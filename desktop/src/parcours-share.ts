import { formatNumber } from "./format";
import type { ParcoursSummary } from "./types";

/**
 * Message de partage d'un parcours : nom, chiffres clés, départ, puis lien du
 * site externe. Renvoie `null` quand le parcours n'a pas de lien à partager.
 */
export function buildShareMessage(p: ParcoursSummary): string | null {
  if (!p.site_url) return null;
  return [
    `${p.name} — ${formatNumber(p.distance_km, 1)} km, ${formatNumber(p.elevation_m)} m D+`,
    `Départ : ${p.start_town}, direction ${p.direction}`,
    p.site_url,
  ].join("\n");
}

/** Lien qui ouvre WhatsApp (application ou Web) avec le message déjà écrit, sans contact choisi. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
