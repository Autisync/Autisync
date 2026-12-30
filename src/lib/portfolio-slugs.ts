/**
 * Addresses of the case study pages: /portfolio/<en> and /pt/portfolio/<pt>.
 * Kept apart from the case studies themselves (lib/portfolio.ts) because the
 * navbar and next.config.ts load the language map, and need only the slugs.
 */
export const CASE_SLUGS = {
    girassol: { en: "grupo-girassol", pt: "grupo-girassol" },
    florentek: { en: "florentek-engineering", pt: "florentek-engineering" },
    mavunzuka: { en: "mavunzuka-filhos", pt: "mavunzuka-filhos" },
    blueHorizon: { en: "blue-horizon", pt: "blue-horizon" },
    healthcare: { en: "healthcare-it-support", pt: "suporte-ti-saude" },
    surveillance: { en: "construction-site-surveillance", pt: "videovigilancia-construcao" },
} as const;

export type CaseKey = keyof typeof CASE_SLUGS;
