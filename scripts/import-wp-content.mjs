/**
 * One-off migration: pulls long-form copy (blog posts, legal pages) from the live
 * WordPress site and writes it as sanitised HTML into src/lib/content/generated/.
 *
 *   node scripts/import-wp-content.mjs
 *
 * Only basic tags survive (headings, paragraphs, lists, emphasis, links, images, tables),
 * with every class and inline style removed, so the Next.js prose styles own the look.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { parseDocument, DomUtils } from "htmlparser2";
import render from "dom-serializer";

const ORIGIN = "https://ecct-cancer.com";
const OUT = new URL("../src/lib/content/generated/", import.meta.url);

const POSTS = [
  "understanding-electro-capacitive-therapy-a-novel-approach-to-cancer-treatment",
  "optimizing-electro-capacitive-cancer-therapy-the-role-of-electric-field-distribution-in-treatment-efficacy",
  "revolutionizing-cancer-treatment-how-innovative-technology-powers-electro-capacitive-cancer-therapy",
  "how-electro-capacitive-therapy-may-halt-cancer-exploring-the-role-of-ccl2-and-il18-in-tumor-suppression",
  "how-electro-capacitive-therapy-affects-breast-cancer-growth-exploring-tumor-angiogenesis",
  "how-a-noncontact-electro-capacitive-cancer-therapy-affects-tumour-growth-and-inflammatory-markers",
  "evaluating-the-impact-of-electro-capacitive-therapy-on-cancer-patient-survival-insights-from-cox-model-analysis",
  "evaluating-survival-factors-in-cancer-patients-treated-with-electro-capacitive-therapy-insights-from-weibull-regression-analysis",
  "ecct-enhancing-cytotoxic-t-cell-response-and-inhibiting-mammary-tumors-in-rats",
];

const LEGAL = [
  "privacy-policy",
  "terms-and-conditions",
  "cancellation-and-refund-policy",
  "shipping-and-delivery",
];

const KEEP = new Set([
  "h2", "h3", "h4", "p", "ul", "ol", "li", "strong", "em", "a", "img",
  "table", "thead", "tbody", "tr", "th", "td", "blockquote", "br",
]);
const DROP = new Set([
  "script", "style", "noscript", "svg", "form", "button", "iframe", "select",
  "input", "textarea", "nav", "header", "footer",
]);
const RENAME = { h1: "h2", h5: "h4", h6: "h4", b: "strong", i: "em" };

const attr = (el, k) => el.attribs?.[k];
const cls = (el) => attr(el, "class") || "";

async function get(url) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (site migration)" } });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return parseDocument(await res.text());
}

function bestSrc(el) {
  const set = attr(el, "srcset") || attr(el, "data-srcset");
  if (set) {
    let best = null, bw = 0;
    for (const part of set.split(",")) {
      const [u, w] = part.trim().split(/\s+/);
      const n = parseInt(w) || 0;
      if (n >= bw) { bw = n; best = u; }
    }
    if (best) return best;
  }
  return attr(el, "data-src") || attr(el, "data-lazy-src") || attr(el, "src");
}

function localHref(href) {
  if (!href) return href;
  if (href.startsWith(ORIGIN) && !href.includes("/wp-content/")) {
    const path = href.slice(ORIGIN.length).replace(/\/$/, "");
    return path || "/";
  }
  return href;
}

const slugify = (s) =>
  s.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

/** Rebuilds a node list keeping only whitelisted tags and attributes. */
function sanitize(nodes, headings) {
  const out = [];
  for (const n of nodes) {
    if (n.type === "text") { out.push(n); continue; }
    if (n.type !== "tag") continue;
    let name = RENAME[n.name] || n.name;
    if (DROP.has(name)) continue;
    if (/screen-reader-text|elementor-screen-only/.test(cls(n))) continue;
    const kids = sanitize(n.children || [], headings);
    if (!KEEP.has(name)) { out.push(...kids); continue; } // unwrap
    const attribs = {};
    if (name === "a") {
      const href = localHref(attr(n, "href"));
      if (!href || href.startsWith("#")) { out.push(...kids); continue; }
      attribs.href = href;
      if (/^https?:/.test(href)) { attribs.target = "_blank"; attribs.rel = "noopener"; }
    }
    if (name === "img") {
      const src = bestSrc(n);
      if (!src || src.startsWith("data:") || /templately\.com/.test(src)) continue;
      attribs.src = src;
      attribs.alt = attr(n, "alt") || "";
      attribs.loading = "lazy";
    }
    const el = { type: "tag", name, attribs, children: kids };
    for (const k of kids) k.parent = el;
    const text = DomUtils.textContent(el).replace(/ /g, " ").trim();
    if (name !== "img" && name !== "br" && !text && !DomUtils.findOne((e) => e.name === "img", kids)) continue;
    if (name === "h2" && headings) {
      let id = slugify(text) || `section-${headings.length + 1}`;
      while (headings.some((h) => h.id === id)) id += "-2";
      attribs.id = id;
      headings.push({ id, text });
    }
    out.push(el);
  }
  return out;
}

const BLOCK = new Set(["h2", "h3", "h4", "p", "ul", "ol", "li", "table", "blockquote", "img"]);
const isBlock = (n) => n.type === "tag" && BLOCK.has(n.name);
const tag = (name, children, attribs = {}) => {
  const el = { type: "tag", name, attribs, children };
  for (const c of children) c.parent = el;
  return el;
};
const textOf = (n) => DomUtils.textContent(n).replace(/ /g, " ").replace(/\s+/g, " ").trim();

/**
 * Tidies a sanitised node list:
 * - loose inline runs become paragraphs (classic-editor content relies on wpautop);
 * - `strong` inside headings is dropped;
 * - with `legal`, list wrappers around whole sections are unwrapped and bold
 *   lead-ins ("**1. Introduction**") become h2 headings.
 */
const norm = (s) => s.toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ").trim();

function tidy(nodes, { legal = false, dropTitle } = {}) {
  // Unwrap list items that hold whole sections (blocks inside), legal pages only.
  const flat = [];
  const unwrapSections = (list) => {
    for (const n of list) {
      if (legal && n.type === "tag" && (n.name === "ol" || n.name === "li") && (n.children || []).some((c) => isBlock(c) && c.name !== "li" ? true : c.name === "li" && c.children?.some(isBlock))) {
        unwrapSections(n.children);
      } else flat.push(n);
    }
  };
  unwrapSections(nodes);

  const out = [];
  let run = [];
  const flush = () => {
    if (!run.length) return;
    // split text on blank lines into separate paragraphs
    let para = [];
    const paras = [];
    for (const n of run) {
      if (n.type === "text" && /\n\s*\n/.test(n.data)) {
        const parts = n.data.split(/\n\s*\n/);
        parts.forEach((p, i) => {
          if (p.trim()) para.push({ type: "text", data: p });
          if (i < parts.length - 1) { paras.push(para); para = []; }
        });
      } else para.push(n);
    }
    paras.push(para);
    for (const p of paras) {
      const el = tag("p", p);
      if (textOf(el)) out.push(el);
    }
    run = [];
  };
  for (const n of flat) {
    if (n.type === "text" && /skip to main content/i.test(n.data)) continue;
    if (isBlock(n)) { flush(); out.push(n); } else run.push(n);
  }
  flush();

  const result = [];
  for (const n of out) {
    if (/^h[2-4]$/.test(n.name)) {
      // headings: strip bold wrappers
      n.children = n.children.flatMap((c) => (c.name === "strong" ? c.children : [c]));
      n.children.forEach((c) => (c.parent = n));
      if (dropTitle && norm(textOf(n)) === norm(dropTitle)) continue;
    }
    if (legal && n.name === "p") {
      const kids = n.children.filter((c) => !(c.type === "text" && !c.data.trim()));
      const first = kids[0];
      if (first?.name === "strong") {
        const head = textOf(first);
        const rest = kids.slice(1);
        if (head && head.length < 90) {
          result.push(tag("h2", [{ type: "text", data: head.replace(/:$/, "") }]));
          const restEl = tag("p", rest);
          if (textOf(restEl)) result.push(restEl);
          continue;
        }
      }
    }
    result.push(n);
  }
  return result;
}

function toHtml(nodes) {
  return render(nodes, { decodeEntities: true, encodeEntities: "utf8" })
    .replace(/ /g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function meta(doc, key) {
  const el = DomUtils.findOne(
    (e) => e.name === "meta" && (attr(e, "property") === key || attr(e, "name") === key),
    doc.children,
  );
  return el ? attr(el, "content") : undefined;
}

/** Main content of an Elementor page: the biggest page/post document outside the header/footer. */
function pageRoot(doc) {
  const inChrome = (e) => {
    for (let p = e; p; p = p.parent)
      if (p.name === "header" || p.name === "footer" || /elementor-location-(header|footer|popup)/.test(cls(p))) return true;
    return false;
  };
  const docs = DomUtils.findAll(
    (e) => /^(wp-page|wp-post)$/.test(attr(e, "data-elementor-type") || "") && !inChrome(e),
    doc.children,
  ).sort((a, b) => DomUtils.textContent(b).length - DomUtils.textContent(a).length);
  if (docs[0]) return docs[0].children;
  // Classic-editor pages: content sits loose in <body> between header and footer.
  const body = DomUtils.findOne((e) => e.name === "body", doc.children);
  return (body.children || []).filter(
    (c) => !(c.type === "tag" && (c.name === "header" || c.name === "footer" || /elementor-location-(popup|footer|header)/.test(cls(c)))),
  );
}

const titleOf = (doc) =>
  DomUtils.textContent(DomUtils.findOne((e) => e.name === "title", doc.children))
    .replace(/\s*[|–-]\s*ECCT( Cancer)?\s*$/i, "")
    .trim();

/** Featured images live on the archive page, not in the post markup. */
async function archiveImages() {
  const doc = await get(`${ORIGIN}/articles-blogs/`);
  const map = {};
  for (const h of DomUtils.findAll((e) => /^h[1-4]$/.test(e.name), doc.children)) {
    const a = DomUtils.findOne((e) => e.name === "a", h.children);
    if (!a) continue;
    const slug = attr(a, "href").replace(ORIGIN, "").replace(/\//g, "");
    // Walk back to the card's image
    let card = h.parent;
    for (let i = 0; i < 6 && card && !DomUtils.findOne((e) => e.name === "img", card.children); i++) card = card.parent;
    const img = card && DomUtils.findOne((e) => e.name === "img", card.children);
    if (img) map[slug] = { src: bestSrc(img), alt: attr(img, "alt") || "" };
  }
  return map;
}

mkdirSync(OUT, { recursive: true });

const images = await archiveImages();
const posts = [];
for (const slug of POSTS) {
  const doc = await get(`${ORIGIN}/${slug}/`);
  const root = DomUtils.findOne((e) => /(^| )entry-content( |$)/.test(cls(e)), doc.children);
  const headings = [];
  let nodes = sanitize(root.children, headings);
  // The post template appends a sidebar ("Blog Details") inside entry-content: cut it off.
  const cut = nodes.findIndex((n) => n.name === "h2" && textOf(n) === "Blog Details");
  if (cut >= 0) nodes = nodes.slice(0, cut);
  const kept = headings.filter((h) => h.text !== "Blog Details");
  headings.length = 0;
  headings.push(...kept);
  const html = toHtml(tidy(nodes));
  const words = DomUtils.textContent(root).split(/\s+/).filter(Boolean).length;
  posts.push({
    slug,
    title: titleOf(doc),
    description: meta(doc, "description") || "",
    published: meta(doc, "article:published_time"),
    modified: meta(doc, "article:modified_time"),
    image: images[slug] ?? null,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    headings,
    html,
  });
  console.log("post", slug, html.length, "chars,", headings.length, "h2");
}
writeFileSync(new URL("posts.json", OUT), JSON.stringify(posts, null, 2) + "\n", "utf8");

const legal = {};
for (const slug of LEGAL) {
  const doc = await get(`${ORIGIN}/${slug}/`);
  const title = titleOf(doc);
  const html = toHtml(tidy(sanitize(pageRoot(doc)), { legal: true, dropTitle: title }));
  legal[slug] = { title, description: meta(doc, "description") || "", html };
  console.log("legal", slug, html.length, "chars");
}
writeFileSync(new URL("legal.json", OUT), JSON.stringify(legal, null, 2) + "\n", "utf8");
