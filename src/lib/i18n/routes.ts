/**
 * English ⇄ Portuguese page map. Used by the navbar language switch, the
 * footer, hreflang metadata and the sitemap. Add a line here when a page
 * gets a Portuguese twin.
 */
import type { Metadata } from "next";
import { OFFERS } from "../offers";
import { CASE_SLUGS } from "../portfolio-slugs";

export const BASE_URL = "https://www.autisync.com";

export const EN_TO_PT: Record<string, string> = {
    "/": "/pt",
    "/servicepackage": "/pt/precos",
    "/about": "/pt/sobre",
    "/contact": "/pt/contacto",
    "/portfolio": "/pt/portfolio",
    "/ServiceQuestionaire": "/pt/questionario",
    "/solutions/devServices": "/pt/servicos/desenvolvimento",
    "/solutions/graphicDesign": "/pt/servicos/design-grafico",
    "/solutions/seo": "/pt/servicos/seo-marketing",
    "/solutions/itConsultation": "/pt/servicos/consultoria-ti",
    "/crm": "/pt/crm",
    "/crm/estate-agents": "/crm/imobiliarias",
    "/crm/trades": "/crm/servicos-tecnicos",
    "/crm/consultants": "/crm/consultores",
    "/crm/agencies": "/crm/agencias",
    "/crm/deliveries": "/crm/entregas",
    "/crm/salons": "/crm/saloes",
    "/crm/legal-finance": "/crm/juridico-financas",
    "/websites/step-inside": "/pt/websites/demonstracao",
    "/quiz": "/pt/diagnostico",
    "/tools": "/pt/ferramentas",
    "/tools/missed-call-cost": "/pt/ferramentas/custo-chamadas-perdidas",
    "/tools/website-cost": "/pt/ferramentas/custo-website",
    "/clinics": "/pt/clinicas",
    "/angola": "/pt/angola",
    "/book": "/pt/marcar",
    "/PrivacyPolicy": "/pt/privacidade",
    "/TermsofUse": "/pt/termos",
    "/legal/privacy": "/pt/legal/privacidade",
    "/legal/terms": "/pt/legal/termos",
    "/legal/data-deletion": "/pt/legal/eliminacao-de-dados",
    "/offers": "/pt/ofertas",
    // Each case study and its twin (lib/portfolio-slugs.ts).
    ...Object.fromEntries(
        Object.values(CASE_SLUGS).map((s) => [`/portfolio/${s.en}`, `/pt/portfolio/${s.pt}`]),
    ),
    // Each offer and its twin (lib/offers.ts).
    ...Object.fromEntries(
        OFFERS.filter((o) => o.lang === "en").map((o) => [`/offers/${o.slug}`, `/pt/ofertas/${o.twin}`]),
    ),
};

export const PT_TO_EN: Record<string, string> = Object.fromEntries(
    Object.entries(EN_TO_PT).map(([en, pt]) => [pt, en]),
);

const clean = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path) || "/";

export const isPtPath = (path: string) => {
    const p = clean(path);
    // Portuguese pages outside /pt, such as /crm/imobiliarias, count too.
    return p === "/pt" || p.startsWith("/pt/") || p in PT_TO_EN;
};

/** Portuguese twin of an English path (falls back to the PT home). */
export const toPt = (path: string) => EN_TO_PT[clean(path)] ?? "/pt";
/** English twin of a Portuguese path (falls back to the EN home). */
export const toEn = (path: string) => PT_TO_EN[clean(path)] ?? "/";

/** Same link in the current language: href("/contact", true) → "/pt/contacto". */
export const localHref = (enPath: string, pt: boolean) => (pt ? toPt(enPath) : enPath);

const abs = (p: string) => (p === "/" ? BASE_URL : `${BASE_URL}${p}`);

/** Metadata `alternates` (canonical + hreflang) for a page, given its English path. */
export function alternatesFor(enPath: string, current: "en" | "pt"): Metadata["alternates"] {
    const en = abs(enPath);
    const pt = abs(EN_TO_PT[enPath]);
    return {
        canonical: current === "pt" ? pt : en,
        languages: { en, pt, "x-default": en },
    };
}

/** Portuguese pages that live outside /pt, such as /crm/imobiliarias. */
export const PT_PATHS_OUTSIDE_PT = Object.keys(PT_TO_EN).filter((p) => p !== "/pt" && !p.startsWith("/pt/"));

/**
 * The page's language for <html lang> and the Content-Language header:
 * pt-AO for the Angola page, pt-PT for the other Portuguese pages,
 * en-GB for the rest (the English copy is British English).
 */
export function htmlLangFor(path: string): "en-GB" | "pt-PT" | "pt-AO" {
    const p = clean(path);
    if (p === "/pt/angola" || p.startsWith("/pt/angola/")) return "pt-AO";
    return isPtPath(p) ? "pt-PT" : "en-GB";
}
