/**
 * Copy for /ecct-outperform-the-competition, verbatim from the live page.
 * The live layout interleaves the TTF and ECCT texts; each pair below is matched by
 * topic. "keyDifferences" and "technical" transcribe two screenshot tables on that page.
 */
export type Row = { label: string; ttf: string; ecct: string };

export const outperform = {
  meta: {
    title: "ECCT-Outperform the Competition",
    description:
      "See how ECCT surpasses traditional cancer treatments with advanced, non-invasive technology, delivering effective and patient-centered care.",
  },
  hero: {
    titleLead: "ECCT:",
    titleAccent: "Outperform the Competition",
    intro: "Why ECCT Outshines Tumor Treating Fields (TTF) in Cancer Care",
    sub: "A Comparative Analysis of Electro-Capacitive Cancer Therapy and Tumor Treating Fields",
  },
  intro: {
    title: "Introduction to ECCT and TTF",
    body: "Both Electro-Capacitive Cancer Therapy (ECCT) and Tumor Treating Fields (TTF) are non-invasive cancer treatments that use electric fields to disrupt the division of cancer cells. However, ECCT and TTF differ significantly in their approach, delivery mechanisms, and overall effectiveness. ECCT has emerged as a more advanced, patient-friendly, and versatile option, offering distinct advantages over TTF. In this section, we will compare these therapies to demonstrate why ECCT is the superior choice for cancer patients.",
  },
  ttf: {
    title: "Understanding Tumor Treating Fields (TTF)",
    body: "Tumor Treating Fields (TTF) is a therapy that uses sinusoidal alternating electric fields to target cancer cells during mitosis. The treatment involves placing electrodes directly on the patient’s skin around the tumor site, generating electric fields that disrupt cancer cell division. TTF has shown efficacy in treating certain cancers like glioblastoma, but it comes with limitations, including skin irritation due to electrode contact and a high treatment burden (patients must wear the device for 18 hours daily).",
  },
  better: {
    title: "Why ECCT Is a Better Choice?",
    rows: [
      {
        label: "Non-Contact Electrodes And Patient Comfort",
        ttf: "Requires direct skin contact with electrodes, which can cause dermatitis and skin irritation over time. Patients need to wear the device for extended periods (up to 18 hours daily).",
        ecct: "Utilizes non-contact capacitive electrodes, ensuring no direct skin irritation. Patients can comfortably wear the device for 2-6 hours per day, making it less invasive and more manageable.",
      },
      {
        label: "Versatility in Cancer Types",
        ttf: "Primarily used for glioblastoma and limited cancer types, focusing mostly on brain tumors",
        ecct: "Effective across a wider range of cancers, including breast, lung, colorectal, and metastatic cancers. It offers broader applicability for patients with advanced or multi-site cancers",
      },
      {
        label: "Mechanism of Action",
        ttf: "Operates on sinusoidal electric fields that disrupt cancer cell mitosis but have limited depth and can cause uneven electric field distribution in complex tumor shapes.",
        ecct: "Uses square wave electric fields, which are more effective in disrupting the polarization of cancer cells during mitosis. The electric field distribution is optimized for better penetration and impact on tumor cells, making it more precise for a variety of tumor geometries",
      },
      {
        label: "Ease of Use and Treatment Burden",
        ttf: "Patients need to wear the device continuously for up to 18 hours per day, severely impacting daily life and mobility",
        ecct: "Patients can use the device for 2-6 hours per day, making it more flexible and easier to integrate into daily routines. ECCT’s portability also allows for easier home-based treatment.",
      },
      {
        label: "Side Effect Profile",
        ttf: "Skin irritation and dermatitis are common side effects due to direct electrode contact. Patients may also experience discomfort from prolonged use.",
        ecct: "Minimal side effects, with only occasional nausea or mild localized discomfort reported. The non-contact nature of the device reduces the risk of skin-related issues, making it more tolerable for long-term use",
      },
    ] satisfies Row[],
  },
  clinical: {
    title: "Clinical Efficacy Comparison",
    rows: [
      {
        label: "Glioblastoma and Brain Tumors",
        ttf: "Proven efficacy in glioblastoma treatment, extending survival times for patients with this aggressive cancer. However, TTF is limited in addressing other cancer types and has a high treatment burden",
        ecct: "Equally effective in treating glioblastoma, with the added advantage of being effective across a wider range of cancers, including metastatic cases. ECCT’s flexibility makes it a superior option for patients with various forms of cancer.",
      },
      {
        label: "Metastatic and Advanced Cancers",
        ttf: "Not widely used for metastatic or multi-site cancers due to limitations in electrode placement and electric field depth",
        ecct: "Specifically designed for multi-site and metastatic cancers, offering a solution for patients with tumors in multiple locations. The electric fields can target multiple metastatic nodules simultaneously, making ECCT an ideal choice for advanced cancer cases.",
      },
    ] satisfies Row[],
  },
  keyDifferences: {
    title: "Key Differences Between ECCT & Tumor Treating Fields (TTF)",
    rows: [
      {
        label: "Waveform of Electric Fields",
        ttf: "Utilizes a sinusoidal (sine) electric waveform. This waveform has a smooth, continuous wave pattern that changes cyclically over time.",
        ecct: "Employs a square electric waveform generated by an oscillator. Square waves switch between high and low states rapidly, creating sharp transitions that are more effective at disrupting cancer cell division.",
      },
      {
        label: "Electrode Contact",
        ttf: "Requires direct contact electrodes attached to the patient’s body. This contact can result in dermatitis or skin irritation, as reported in studies by Kirson et al. (2007)",
        ecct: "Uses non-contact electrodes embedded within wearable apparel, reducing the risk of skin-related side effects and improving patient comfort.",
      },
      {
        label: "Source of Power",
        ttf: "Operates using a large, external generator that must be worn continuously, increasing treatment burden.",
        ecct: "Powered by a small battery within the oscillator, allowing for more comfortable and flexible use, particularly in home-based treatment.",
      },
    ] satisfies Row[],
    technical: [
      {
        label: "Mechanism",
        ecct: "Capacitive (pure electric field, no current)",
        ttf: "Quasi-Electrostatic (quasi-conductive, electric field containing current)",
      },
      {
        label: "Contact",
        ecct: "Completely Non-contact",
        ttf: "Using high-conductive ceramic electrodes with direct contact with skin",
      },
      {
        label: "Penetration",
        ecct: "Penetrating through air layers",
        ttf: "No air layer permitted",
      },
      {
        label: "Voltage",
        ecct: "Relatively low voltages (<+-30Vpp)",
        ttf: "Relatively higher voltages (>50V)",
      },
      {
        label: "Effectiveness",
        ecct: "Effective to air-contact or interfacial tumors (not so good to bulk solid tumors)",
        ttf: "Work only on the solid tumor (Might not be possible for air-contact tumors)",
      },
    ] satisfies Row[],
  },
};
