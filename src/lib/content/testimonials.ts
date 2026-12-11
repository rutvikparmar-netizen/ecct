/** Survivor stories and FAQ, generated verbatim from the live /testimonials page. */
import data from "./generated/testimonials.json";

export type Story = (typeof data.stories)[number];

export const testimonialsPage = data;
export const faq = data.faq;
