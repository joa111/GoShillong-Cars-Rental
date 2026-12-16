import { copy } from "@/lib/copy";
import { site } from "@/lib/site";

export type WhatsAppLinkOptions = {
  carName?: string;
};

/**
 * Build a wa.me deep link using the business WhatsApp number and prefilled copy.
 */
export function buildWhatsAppLink(options: WhatsAppLinkOptions = {}): string {
  const carName = options.carName?.trim();
  const message = carName ? copy.whatsapp.car(carName) : copy.whatsapp.general;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
