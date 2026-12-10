import { site } from "@/data/config";

export function whatsappUrl(bericht: string): string | undefined {
  const nummer = site.whatsapp.replace(/\D/g, "");
  if (!nummer || nummer === "31600000000") return undefined;
  return `https://wa.me/${nummer}?text=${encodeURIComponent(bericht)}`;
}

export function mailtoUrl(onderwerp: string, bericht: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(onderwerp)}&body=${encodeURIComponent(bericht)}`;
}

export function netjes(waarde: string): string {
  return waarde.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
}

export function escapeHtml(waarde: string): string {
  return waarde
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
