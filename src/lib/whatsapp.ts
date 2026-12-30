import { site } from "./site";

/** A plain link. Nothing from WhatsApp loads on this site. */
export const whatsappUrl = (text = `Hello ${site.name}, I have a question.`) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
