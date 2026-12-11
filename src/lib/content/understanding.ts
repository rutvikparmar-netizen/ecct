/** Copy for /understanding-ecct, verbatim from the live page. */
import { wpMedia } from "@/lib/site";

export const understanding = {
  meta: {
    title: "Understanding ECCT | Electro-Capacitive Cancer Therapy Explained",
    description:
      "Understand ECCT (Electro-Capacitive Cancer Therapy), a non-invasive treatment that uses electric fields to target cancer cells while protecting healthy tissue.",
  },
  hero: {
    titleLead: "Understanding",
    titleAccent: "Electro-Capacitive Cancer Therapy (ECCT)",
    intro: "The Science Behind an Innovative, Non-Invasive Cancer Treatment",
    cta: "Explore How ECCT Works",
  },
  what: {
    title: "What is ECCT?",
    body: "Electro-Capacitive Cancer Therapy (ECCT) is a non-invasive, low-intensity cancer treatment that uses intermediate frequency electric fields to target cancer cells. By disrupting the electrical processes that drive cell division, ECCT prevents cancer cells from multiplying, leading to their self-destruction (apoptosis) without harming healthy cells.",
    image: {
      src: wpMedia("2024/11/Untitled-1.png"),
      width: 1444,
      height: 473,
      alt: "Illustration of a patient lying between two capacitive electrode panels, with electric field lines passing through the body",
    },
  },
  benefits: {
    title: "Key Benefits",
    items: [
      "Non-invasive, no need for surgical intervention",
      "Minimal side effects compared to chemotherapy and radiation.",
      "Targeted therapy with personalized treatment protocols.",
    ],
  },
  principle: {
    title: "Principle of ECCT",
    body: "The principle behind ECCT is the disruption of cancer cell mitosis using low-frequency electric fields. Cancer cells, which divide rapidly, are more electrically polarized than normal cells. ECCT takes advantage of this by creating intermediate-frequency (100-200 KHz) electric fields that interrupt the microtubule formation required for cell division, leading to mitotic arrest and cell death.",
    image: {
      src: wpMedia("2024/10/9-1-e1730204373800.png"),
      width: 420,
      height: 320,
      alt: "Illustration of cancer cells",
    },
  },
  devices: {
    title: "ECCT Devices and Components",
    oscillator: {
      title: "Oscillator",
      points: [
        "A portable electric field generator that produces specific low-frequency electric fields.",
        "The oscillator is compact and lightweight, allowing it to be worn for extended periods.",
      ],
      specs: [
        { label: "Operating frequency", value: "100-200 KHz" },
        { label: "Voltage range", value: "18-30 Vpp" },
      ],
      image: {
        src: wpMedia("2026/06/ECCT-Control-Unit.webp"),
        width: 1054,
        height: 1492,
        alt: "ECCT oscillator control units",
      },
    },
    apparel: {
      title: "Capacitive Electrode Apparel",
      specs: [] as { label: string; value: string }[],
      points: [
        "The electrodes are embedded in wearable garments, such as vests or patches.",
        "These electrodes generate electric fields around the tumor without direct contact with the skin, making the treatment more comfortable and reducing skin irritation risks.",
        "The patient wears this apparel for 2-6 hours daily depending on the treatment plan.",
      ],
      image: {
        src: wpMedia("2026/06/ECCT-Image-7.webp"),
        width: 1086,
        height: 1448,
        alt: "ECCT vest with control units",
      },
    },
  },
  works: {
    title: "How ECCT Works?",
    intro:
      "ECCT uses low-frequency electric fields to target the cancer cells’ electrical properties. By interfering with microtubules, which play a vital role in cell division, ECCT prevents cancer cells from dividing, forcing them into apoptosis (cell death).",
    lead: "Here’s a breakdown of how ECCT affects cancer cells",
    steps: [
      {
        title: "Disruption of Mitosis",
        body: "The electric fields alter the process of cell division, particularly in cancer cells, where the mitotic spindle is disrupted, leading to improper chromosome segregation and cell death.",
        image: {
          src: wpMedia("2024/10/13-1.png"),
          width: 1159,
          height: 416,
          alt: "Diagram of a cell dividing through the stages of mitosis",
        },
      },
      {
        title: "Apoptosis Induction",
        body: "As the cancer cells cannot divide properly, they undergo programmed cell death, reducing tumor size and preventing further growth.",
        image: {
          src: wpMedia("2024/10/12-1.png"),
          width: 470,
          height: 353,
          alt: "Diagram of apoptosis: pre-apoptotic, early apoptotic and late apoptotic cells",
        },
      },
    ],
  },
  protocol: {
    title: "Procedure and Treatment Protocol",
    intro: "The ECCT treatment follows a structured, three-step process",
    steps: [
      {
        title: "Tumor Localization",
        body: "Based on CT or MRI scans, the exact location of the tumor is identified.",
      },
      {
        title: "Electrode Design",
        body: "Capacitive electrodes are customized to the patient’s anatomy and tumor replacement.",
      },
      {
        title: "Optimization",
        body: "The electric field distribution is calculated to ensure the tumor receives the required intensity without affecting healthy tissue.",
      },
    ],
    usage: {
      title: "Usage",
      lead: "The patient wears the device for 2-6 hours daily",
      body: "The treatment duration depends on the tumor size & types. For early-stage tumors, 2 hours may suffice, while advanced cases may require longer sessions",
    },
  },
  removal: {
    title: "How Dead Cancer Cells Are Removed",
    body: "After the cancer cells are destroyed, the body naturally eliminates them through the immune system’s process of phagocytosis. In cases where tumors are large, surgical removal may be required to prevent the accumulation of dead cells, which could otherwise interfere with the treatment",
  },
  integration:
    "ECCT can be integrated with conventional treatments, such as chemotherapy, surgery, and radiation. This combination can enhance overall treatment efficacy, particularly in shrinking tumors prior to surgery or in cases where chemotherapy has failed. The synergistic effect between ECCT and traditional treatments boosts survival rates and improves the quality of life for patients.",
  clinical: {
    title: "Clinical Testing and Efficacy",
    body: "ECCT has undergone rigorous clinical testing, with promising results in various cancers, including glioblastoma, breast cancer, and lung cancer. Trials have demonstrated significant tumor shrinkage and improved patient survival with fewer side effects than traditional therapies. ECCT’s ability to be used for extended periods without causing cumulative toxicity is a major advantage.",
  },
  conclusion:
    "Electro-Capacitive Cancer Therapy (ECCT) is a revolutionary cancer treatment that offers hope for patients with advanced or treatment-resistant cancers. By using low-frequency electric fields to disrupt cancer cell division, ECCT provides a non-invasive, safe, and effective treatment option. With clinical evidence supporting its efficacy, ECCT is increasingly becoming a valuable tool in the fight against cancer, offering patients personalized care and an improved quality of life",
};
