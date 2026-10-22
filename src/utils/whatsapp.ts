import { WHATSAPP_RECIPIENT } from "../config/site";
import { formatPrice } from "../data/pricing";

function field(data: FormData, name: string): string {
  return String(data.get(name) ?? "").trim();
}

function contactLines(data: FormData): string[] {
  return [
    `Naam: ${field(data, "naam")}`,
    ...(field(data, "telefoon") ? [`Telefoon: ${field(data, "telefoon")}`] : []),
    `E-mail: ${field(data, "email")}`,
  ];
}

export function contactMessage(data: FormData): string {
  return ["Contactvraag vakantiehuis 227", "", ...contactLines(data), "",
    `Bericht: ${field(data, "bericht")}`].join("\n");
}

export function bookingMessage(data: FormData, price: { total: number; nights: number }): string {
  return [
    "Reserveringsaanvraag vakantiehuis 227", "", ...contactLines(data), "",
    `Aankomst: ${field(data, "aankomst")}`,
    `Vertrek: ${field(data, "vertrek")}`,
    `Volwassenen: ${field(data, "volwassenen")}`,
    `Kinderen: ${field(data, "kinderen")}`,
    `Baby’s: ${field(data, "baby")}`,
    `Aantal nachten: ${price.nights}`,
    `Totale huurprijs: ${formatPrice(price.total)}`,
    "Exclusief €300 terugbetaalbare borg en eventuele eindschoonmaak (€50).",
    `Opmerkingen: ${field(data, "opmerkingen") || "Geen"}`,
    "", "Graag ontvang ik een bevestiging van deze aanvraag.",
  ].join("\n");
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_RECIPIENT}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}
