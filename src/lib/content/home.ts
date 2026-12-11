/**
 * Homepage copy, taken word-for-word from the current ecct-cancer.com homepage (Dec 2026).
 * Only obvious typos were corrected. Do not add new claims here without client approval.
 */
import { wpMedia } from "@/lib/site";

type Img = { src: string; width: number; height: number; alt: string };

export const hero = {
  eyebrow: "Next-Generation, Non-Invasive Cancer Care",
  title: "ECCT Cancer Therapy for Personalized, Home-Based Tumor Treatment",
  /** The same title, set on three fixed lines; the first is ink, the rest accent. */
  titleLines: [
    "ECCT Cancer Therapy for",
    "Personalized, Home-Based",
    "Tumor Treatment",
  ],
  intro:
    "Electro-Capacitive Cancer Therapy is a non-invasive, wearable treatment that uses precisely tuned electric fields to disrupt cancer cell growth without harming healthy tissue. Designed for patient-specific customization using medical history, imaging, tumor mapping, and body measurements.",
  primaryCta: "Book a Consultation",
  secondaryCta: "Explore How ECCT Works",
  features: [
    "Non-Invasive and Wearable",
    "Personalized Disease Mapping",
    "Home-Based Daily Use",
    "Compatible with Ongoing Treatment",
  ],
  /** Transparent cutout supplied by the client; the background behind it is drawn in CSS. */
  cutout: {
    src: "/images/hero-woman.webp",
    width: 569,
    height: 1024,
    alt: "Woman wearing the ECCT vest",
  } satisfies Img,
  /**
   * Floating cards beside the figure. Every value restates the vest specs and the
   * session guidance published elsewhere on this page; nothing here is new data.
   */
  cards: {
    field: {
      label: "Electric field",
      status: "Tuned",
      value: "150–250 kHz",
      note: "Low-intensity, mapped to the treatment area",
    },
    battery: {
      label: "Battery life",
      value: "8+",
      unit: "hours",
      note: "ECCT Vest · 520 g",
    },
  },
};

export const about = {
  eyebrow: "What is ECCT",
  title: "What Is ECCT Cancer Therapy?",
  /** The same title, split for the two-tone setting. */
  titleLead: "What Is",
  titleAccent: "ECCT Cancer Therapy?",
  image: {
    src: wpMedia("2026/06/ECCT-Image-7.webp"),
    width: 1086,
    height: 1448,
    alt: "ECCT Vest with control units",
  } satisfies Img,
  body: [
    "Electro-Capacitive Cancer Therapy (ECCT) is a non-invasive, wearable, home-based cancer treatment that uses precisely tuned low-intensity electric fields to disrupt tumor cell growth without harming healthy tissue. Each ECCT setup is customized using the patient’s medical history, imaging, disease location, and body measurements so the therapy can be aligned to the targeted area as accurately as possible.",
    "ECCT is designed to support personalized cancer care through a medical-grade wearable system that can be configured for different anatomical regions, including brain, thorax, abdomen, and extensive body-area coverage depending on the case requirements.",
  ],
  points: [
    {
      term: "Targeted Electric Field Therapy",
      detail:
        "ECCT uses low-intensity oscillating electric fields designed to interfere with cancer cell activity in the mapped treatment area.",
    },
    {
      term: "Wearable and Home-Based",
      detail:
        "The ECCT system is built for continuous daily use through customized wearable configurations that fit the patient’s body and treatment area.",
    },
    {
      term: "Non-Invasive and Healthy-Tissue Safe",
      detail:
        "The therapy is designed to target tumor growth without surgery, chemicals, or radiation-based tissue damage.",
    },
    {
      term: "Personalized for Each Case",
      detail:
        "Each setup is customized using diagnosis, scans, disease mapping, and body measurements to match the patient’s specific condition.",
    },
  ],
};

export const howItWorks = {
  eyebrow: "How ECCT Works",
  title: "ECCT Cancer Therapy Works in Four Personalized Steps",
  /** The same title, split for the two-tone setting. */
  titleLead: "ECCT Cancer Therapy Works in",
  titleAccent: "Four Personalized Steps",
  intro:
    "ECCT uses a non-invasive, wearable electric-field system designed to target the mapped tumor region, interfere with cancer cell activity, and support continuous treatment through a personalized home-based setup.",
  steps: [
    {
      title: "Personalized Disease Mapping",
      body: "The treatment area is identified using medical history, imaging, tumor location, and body measurements to select the most appropriate ECCT wearable configuration.",
    },
    {
      title: "Targeted Electric Field Delivery",
      body: "The ECCT system generates low-intensity oscillating electric fields that are directed to the mapped body region through a customized wearable setup.",
    },
    {
      title: "Disruption of Cancer Cell Activity",
      body: "These tuned electric fields are designed to interfere with malignant cell behavior and disrupt the structural processes involved in continued tumor-cell division.",
    },
    {
      title: "Continuous Home-Based Treatment",
      body: "Because ECCT is wearable and non-invasive, therapy can continue through daily use at home, supporting consistent treatment delivery over time.",
    },
  ],
};

export const benefits = {
  eyebrow: "Patient Benefits",
  title: "Why Patients Choose ECCT",
  titleLead: "Why Patients",
  titleAccent: "Choose ECCT",
  image: {
    src: wpMedia("2026/06/ECCT-Image-2.webp"),
    width: 1086,
    height: 1448,
    alt: "ECCT Helmet with control unit",
  },
  intro:
    "A treatment philosophy built around the patient — comfortable, dignified, evidence-based, and human.",
  items: [
    {
      title: "Non-Invasive",
      body: "No surgery, no injections, no incisions. Just a comfortable wearable device.",
    },
    {
      title: "No Radiation",
      body: "Uses low-intensity electric fields — no ionizing radiation or harmful exposure.",
    },
    {
      title: "Personalized Device",
      body: "Each device is custom-calibrated to your tumor type, location, and treatment plan.",
    },
    {
      title: "Home-Based Treatment",
      body: "Receive therapy in the comfort of your home — no hospital admission required.",
    },
    {
      title: "Immune-System Friendly",
      body: "Activates the body's natural defenses — supports immunity instead of suppressing it.",
    },
    {
      title: "Comfortable Wearable",
      body: "Lightweight, breathable garments designed for all-day wear — even during sleep.",
    },
    {
      title: "Zero Chemicals",
      body: "No drugs, no chemicals, no toxic side-effects to manage during or after therapy.",
    },
    {
      title: "Global Accessibility",
      body: "Available worldwide with remote monitoring and dedicated patient support teams.",
    },
  ],
};

export const conditions = {
  eyebrow: "Treatable Conditions",
  title: "Designed to Support a Wide Spectrum of Cancers",
  intro:
    "ECCT therapy has been studied and applied across more than 20 cancer types — each with a custom-tuned treatment protocol.",
  items: [
    "Breast Cancer",
    "Brain Tumor",
    "Lung Cancer",
    "Liver Cancer",
    "Pancreatic Cancer",
    "Colorectal Cancer",
    "Bladder Cancer",
    "Uterine Cancer",
    "Prostate Cancer",
    "Ovarian Cancer",
    "Cervical Cancer",
    "Kidney Cancer",
    "Thyroid Cancer",
    "Skin Cancer",
    "Lymphoma",
    "Bone Cancer",
    "Stomach Cancer",
    "Esophageal Cancer",
  ],
  cta: "Don't see your condition? Speak to a specialist",
  titleLead: "Designed to Support a Wide",
  titleAccent: "Spectrum of Cancers",
  ctaLead: "Don't see your condition?",
  ctaAction: "Speak to a specialist",
  /** The same 18 conditions, grouped by body region for scanning. */
  groups: [
    { region: "Brain & Neck", items: ["Brain Tumor", "Thyroid Cancer"] },
    {
      region: "Thorax",
      items: ["Breast Cancer", "Lung Cancer", "Esophageal Cancer"],
    },
    {
      region: "Skin, Bone & Lymphatic",
      items: ["Skin Cancer", "Bone Cancer", "Lymphoma"],
    },
    {
      region: "Abdomen & Pelvis",
      items: [
        "Liver Cancer",
        "Pancreatic Cancer",
        "Stomach Cancer",
        "Colorectal Cancer",
        "Kidney Cancer",
        "Bladder Cancer",
        "Uterine Cancer",
        "Prostate Cancer",
        "Ovarian Cancer",
        "Cervical Cancer",
      ],
    },
  ],
};

/* ---------- Wearable system (data copied from the live site's device tabs) ---------- */

const small = (path: string, title: string): Img & { title: string } => ({
  src: wpMedia(path),
  width: 300,
  height: 400,
  alt: title,
  title,
});

export type Device = {
  id: string;
  tab: string;
  title: string;
  category: string;
  desc: string;
  specs: { label: string; value: string }[];
  images: (Img & { title?: string })[];
};

export const wearableSystem = {
  eyebrow: "The Wearable System",
  title: "Medical-Grade Devices, Engineered for You",
  intro:
    "A complete family of ECCT instruments — therapeutic wearables, the smart control unit that powers them, and a precision detector to verify every session.",
  cta: "Request Device Info",
  titleLead: "Medical-Grade Devices,",
  titleAccent: "Engineered for You",
};

export const devices: Device[] = [
  {
    id: "helmet",
    tab: "Helmet",
    title: "ECCT Helmet",
    category: "Cranial Therapy",
    desc: "Engineered for brain tumors and neuro-oncology applications, the ECCT Helmet delivers precisely targeted electric fields to the cranial region while remaining comfortable for extended wear, even during sleep.",
    specs: [
      { label: "Treatment Area", value: "Cranial Region" },
      { label: "Weight", value: "680 g" },
      { label: "Battery Life", value: "8+ Hours" },
      { label: "Frequency Range", value: "100–300 kHz" },
    ],
    images: [
      {
        src: wpMedia("2026/06/ECCT-Image-2.webp"),
        width: 1086,
        height: 1448,
        alt: "ECCT Helmet with control unit",
        title: "ECCT Helmet",
      },
      small("2026/07/1-1.webp", "Helmet Full Head"),
      small("2026/07/2-1.webp", "Helmet Full Mask"),
      small("2026/07/3-1.webp", "Helmet Full Neck"),
      small("2026/07/4-1.webp", "Mask Full Head"),
    ],
  },
  {
    id: "vest",
    tab: "Vest",
    title: "ECCT Vest / Jacket",
    category: "Thoracic & Abdominal Therapy",
    desc: "A lightweight, breathable wearable that delivers therapy to the chest and abdomen — covering breast, lung, liver, pancreas and stomach regions with comfortable all-day wear.",
    specs: [
      { label: "Treatment Area", value: "Thorax & Abdomen" },
      { label: "Weight", value: "520 g" },
      { label: "Battery Life", value: "8+ Hours" },
      { label: "Frequency Range", value: "150–250 kHz" },
    ],
    images: [
      {
        src: wpMedia("2026/06/ECCT-Image-7.webp"),
        width: 1086,
        height: 1448,
        alt: "ECCT Vest with control units",
        title: "ECCT Vest",
      },
      small("2026/07/1-2.webp", "Vest Thorax Standard"),
      small("2026/07/2-2.webp", "Vest Thorax Abdomen"),
      small("2026/07/3-2.webp", "Sleeping Bag"),
    ],
  },
  {
    id: "blanket",
    tab: "Blanket",
    title: "ECCT Blanket",
    category: "Whole-Body Therapy",
    desc: "A flexible therapeutic blanket for whole-body or lower-region treatment. Ideal for use during rest or sleep, offering wide-area coverage with consistent field uniformity.",
    specs: [
      { label: "Treatment Area", value: "Whole Body" },
      { label: "Weight", value: "1.2 kg" },
      { label: "Battery Life", value: "8+ Hours" },
      { label: "Frequency Range", value: "120–280 kHz" },
    ],
    images: [
      {
        src: wpMedia("2026/06/ECCT-Image-5.webp"),
        width: 1086,
        height: 1448,
        alt: "ECCT Blanket on a bed",
        title: "ECCT Blanket",
      },
      small("2026/07/Untitled-design-1-1.webp", "ECCT Blanket"),
    ],
  },
  {
    id: "control",
    tab: "Control Unit",
    title: "ECCT Control Unit",
    category: "Therapy Controller",
    desc: "The intelligent core that powers every ECCT wearable. Calibrates the exact frequency and field intensity for your treatment protocol, tracks every session, and provides real-time monitoring of therapy delivery.",
    specs: [
      { label: "Compatibility", value: "All ECCT Wearables" },
      { label: "Weight", value: "250 g" },
      { label: "Battery Life", value: "8+ Hours" },
      { label: "Frequency Output", value: "100–300 kHz" },
    ],
    images: [
      {
        src: wpMedia("2026/06/ECCT-Control-Unit.webp"),
        width: 1054,
        height: 1492,
        alt: "ECCT Control Units",
        title: "ECCT Control Unit",
      },
      small("2026/07/1-3.webp", "DC Pulse"),
      small("2026/07/3-3.webp", "ECCT Control Unit"),
    ],
  },
  {
    id: "detector",
    tab: "Field Detector",
    title: "Electric Field Detector",
    category: "Diagnostic Instrument",
    desc: "A precision tool used by ECCT specialists to verify that the electric field is being delivered correctly and reaching the targeted area at the required intensity — ensuring every therapy session is calibrated for maximum efficacy.",
    specs: [
      { label: "Function", value: "Field Verification" },
      { label: "Weight", value: "180 g" },
      { label: "Battery Life", value: "8+ Hours" },
      { label: "Detection Range", value: "50–500 kHz" },
    ],
    images: [
      {
        src: wpMedia("2026/06/Electric-Field-Detector.webp"),
        width: 1341,
        height: 1173,
        alt: "ECCT Electric Field Detector",
        title: "Electric Field Detector",
      },
      small("2026/07/2-3.webp", "Electric Field Detector"),
    ],
  },
];

/* ---------- What to expect / What you wear ---------- */

export const expect = {
  eyebrow: "What To Expect",
  title: "What Patients and Families May Expect from ECCT Treatment",
  titleLead: "What Patients and Families May Expect",
  titleAccent: "from ECCT Treatment",
  chartTitle: "Session length",
  chartNote: "Builds up as you adjust",
  body: [
    "ECCT treatment involves wearing a specially designed device embedded with capacitance electrodes that deliver low-intensity electric fields directly to the tumor site. Each treatment session typically lasts between 5 and 15 minutes and is usually performed twice a day. As patients become accustomed to the device, the duration of each session can gradually be increased to 2–3 hours.",
    "Using low-voltage electric fields, ECCT is designed to be safe for daily use. The therapy is completely non-invasive, comfortable to wear, and does not cause pain, discomfort, or harm to healthy tissues.",
  ],
  /** Restates figures from the paragraph above; no new information. */
  figures: [
    { value: "5–15", unit: "minutes", label: "Each session to start" },
    { value: "2×", unit: "a day", label: "Usual frequency" },
    { value: "2–3", unit: "hours", label: "Per session, over time" },
  ],
};

export const wear = {
  eyebrow: "What You Wear",
  title: "ECCT Wearable Components Customized to the Treatment Area",
  titleLead: "ECCT Wearable Components",
  titleAccent: "Customized to the Treatment Area",
  body: [
    "ECCT uses a personalized wearable system in which the treatment components are selected according to the patient’s cancer location, mapped body region, imaging findings, and body measurements.",
    "Depending on the case, ECCT may use head, thorax, abdomen, or extensive-coverage wearable models so the electric field can be delivered to the intended anatomical area through a non-invasive, home-based setup.",
  ],
  selection: {
    title: "How the Wearable Setup Is Selected",
    body: "The ECCT configuration is not one-size-fits-all. The wearable model is chosen based on the cancer site, treatment coverage required, patient measurements, and imaging-based mapping of the disease.",
  },
  components: [
    {
      title: "Head and Brain Models",
      body: "Used for cases requiring brain-region coverage, with different configurations for whole-brain or focused-area support.",
    },
    {
      title: "Thorax and Abdomen Models",
      body: "Used for treatment areas involving the chest, lungs, liver, spine, abdomen, and related regional coverage.",
    },
    {
      title: "Extensive-Coverage Models",
      body: "Used when wider body-area coverage is needed, including solutions designed for larger treatment zones below the head and neck.",
    },
    {
      title: "Control and Field-Delivery System",
      body: "The wearable setup is connected to the ECCT control unit, which delivers the tuned low-intensity electric field through the selected configuration.",
    },
  ],
};

/* ---------- Testimonials and gallery ---------- */

export const testimonials = {
  eyebrow: "Testimonials",
  title: "ECCT Cancer Survivor Stories",
  titleLead: "ECCT Cancer",
  titleAccent: "Survivor Stories",
  intro:
    "Real patients, real recoveries. These are the people whose lives were changed by ECCT — proof that hope, science, and perseverance can rewrite even the most difficult prognosis.",
  /** Titles transcribed from the story images themselves. */
  items: [
    [
      "2026/08/1-9.webp",
      "Kidney",
      "Stage 4 Kidney Cancer: A Decade Without Reported Progression",
    ],
    [
      "2026/08/1-8.webp",
      "Brain",
      "When Pineal Cancer Spread Into Critical Brain Regions",
    ],
    [
      "2026/08/1-7.webp",
      "Breast",
      "Breast Cancer Remission Followed by Pregnancy and Motherhood",
    ],
    [
      "2026/08/1-6.webp",
      "Brain",
      "Brainstem Cavernoma: More Than a Decade Without High-Risk Surgery",
    ],
    [
      "2026/08/1-5-1.webp",
      "Breast",
      "Triple-Negative Grade 3 Breast Cancer: Ten Years Without Reported Recurrence",
    ],
    [
      "2026/08/1-4-1.webp",
      "Tongue",
      "Stage 4 Tongue Cancer: Five Years With the Tongue Preserved",
    ],
    [
      "2026/08/1-3-1.webp",
      "Breast",
      "Large Breast Cancer: Ten-Year Remission With a Breast-Conserving Strategy",
    ],
  ].map(([path, category, title]) => ({
    src: wpMedia(path),
    width: 1536,
    height: 1024,
    category,
    title,
  })),
};

export const gallery = {
  title: "Our Gallery",
  titleLead: "Our",
  titleAccent: "Gallery",
  hint: "Select an image to view it full size",
  items: [
    {
      src: wpMedia("2026/08/4-3.webp"),
      width: 1600,
      height: 900,
      alt: "What to Expect from ECCT Treatment",
    },
    {
      src: wpMedia("2026/08/3-7.webp"),
      width: 1600,
      height: 959,
      alt: "How to Start ECCT Treatment",
    },
    {
      src: wpMedia("2026/08/2-7.webp"),
      width: 1448,
      height: 1086,
      alt: "Personalized. Wearable. Non-Invasive.",
    },
    {
      src: wpMedia("2026/08/1-6-1.webp"),
      width: 1600,
      height: 900,
      alt: "How ECCT Works",
    },
  ],
};

/* ---------- Consultation form ---------- */

export const consult = {
  titleLines: [
    "Consult Our",
    "ECCT Cancer Therapy Experts",
    "For Your Device!",
  ],
  submit: "Schedule Meeting",
};
