# ecct-cancer.com: audit of the current WordPress site

Captured 2026-12-10 from the live site (browser + public REST API).

## Stack today
- WordPress 7.1.5, theme `v12`, Elementor 4.4.1 + Elementor Pro / Pro Elements
- Add-on plugins: Header Footer Elementor, Essential Addons, HT Mega, Royal Elementor Addons,
  Elementor Custom Captcha, Telephone Field for Elementor Forms, Click to Chat (WhatsApp),
  All in One SEO 5.0.5.1, Site Kit by Google

## Colors (keep these)
| Role | Hex | Where it is used |
|---|---|---|
| Primary purple | `#5B2D74` | Buttons, headings, top bar (Elementor "primary") |
| Plum | `#653366` | Borders (12% alpha), secondary fills |
| Lavender | `#9B6BCB` | Gradients |
| Light lavender | `#D4A8F0` / `#C8A5E8` | Hero gradient text, glows |
| Soft tint | `#EADCF5` / `#E5D4F5` | Soft backgrounds, chips |
| Section background | `#F7F4FA` | Light sections |
| Deep ink | `#1A0D22` / `#14071C` | Dark text, hero overlays |
| Body text | `#3A2A44`, `#6B5A7A` | Paragraphs |
| Gold accent | `#D3A950` | Elementor "secondary" (rarely used) |

Key gradients:
- `linear-gradient(135deg, #653366 0%, #9B6BCB 100%)` (buttons/cards)
- `linear-gradient(135deg, #FFFFFF 0%, #D4A8F0 50%, #9B6BCB 100%)` (hero headline text)
- `radial-gradient(circle, #C8A5E8, transparent 70%)` (glow orbs)

Unused or inconsistent values: Elementor default green `#61CE70` and grey `#7A7A7A` are still in the kit.
Most paragraphs render in `#999999` and links in bootstrap blue `#337AB7`, which is low contrast and off-brand.

## Fonts (currently inconsistent; to be replaced)
Seven families load on one page: **Lato** (most body text), **Sora** (homepage headings/buttons),
**Poppins** (inner page headings), **Inter**, **Onest**, **Montserrat**, plus **Roboto / Roboto Slab**
as Elementor globals. Font Awesome 4, 5 *and* 6 are all loaded.
The homepage uses Sora; every inner page uses Poppins, so the two don't match.

## Content totals
| Type | Count |
|---|---|
| Pages (published) | **46** |
| Blog posts | **9** (all dated 2024-11-05, category "Blog") |
| Media files | **529** |
| Categories / Tags | 2 / 15 |

### Pages by status
**Main site (keep, 17):** `/` (new-landing-page), understanding-ecct, application-of-ecct, collaborations,
ecct-outperform-the-competition, articles-blogs, videos, gudies-and-resources, testimonials, contact-us,
schedule-meeting, frequently-asked-questions, press-and-media, events-webinars, shorts,
nifi-technology, precision-oncology

**Legal (keep, 4):** privacy-policy, terms-and-conditions, cancellation-and-refund-policy, shipping-and-delivery

**Utility (keep, 2):** thank-you, thank-you-for-schedule

**Old/duplicate (review, likely remove or redirect, 23):**
- Old homepages: `home`, `home-2`
- Duplicate: `utperform-the-competition` (typo copy of ecct-outperform-the-competition)
- `blog-pages`, `sitemap` (HTML sitemap)
- Thyroid series: the-thyroid-cancer-page, understanding-thyroid-cancer,
  recognizing-thyroid-cancer-symptoms1–5, recognizing-thyroid-cancer-symptoms-pages,
  latest-treatment-options-for-thyroid-cancer-1–5, latest-treatment-options-for-thyroid-cancer-pages
- Unfinished template pages that are publicly visible: `rgcc-mpg_heading`, `latest-treatment-options-mpg_heading`,
  `recognizing-thyroid-cancer-symptoms-a-guide-for-city-region-name`,
  `latest-treatment-options-for-thyroid-cancer-in-city-name-india`

## SEO issues found
- `post-sitemap1.xml` is **empty**, so the 9 blog posts are not in the sitemap.
- All 46 pages, including the template and duplicate pages, are in `sitemap-pages.xml`.
- Most inner pages have **no `<h1>`** (checked 12 pages; only /articles-blogs has one, and it renders at 18px).
- The misspelled slug `/gudies-and-resources/` is in the main menu.

## Forms
Two identical forms on the homepage: Full Name, Email, Mobile (WhatsApp), Country, State, City, Message,
captcha, "Schedule Meeting". After submission the user is sent to /thank-you-for-schedule. There is also a WhatsApp floating button.
