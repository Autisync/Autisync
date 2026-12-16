import type { Metadata } from "next";
import { OffersIndex } from "@/app/components/OfferLanding";
import { BASE_URL } from "@/lib/i18n/routes";

// Autisync's offers that are running (lib/offers.ts), one card each.
export const revalidate = 3600;
const TITLE = "Ofertas Autisync até 31 de janeiro";
const DESCRIPTION = "1.º mês grátis no CRM, análise grátis ao site e ao perfil no Google, e instalação grátis da rececionista com IA. Cada uma começa por uma chamada gratuita de 15 minutos.";

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: `${BASE_URL}/pt/ofertas`, languages: { en: `${BASE_URL}/offers`, pt: `${BASE_URL}/pt/ofertas`, "x-default": `${BASE_URL}/offers` } },
    openGraph: { type: "website", url: `${BASE_URL}/pt/ofertas`, siteName: "Autisync", locale: "pt_PT", title: TITLE, description: DESCRIPTION, images: [{ url: "/og-image.png" }] },
};

export default function Page() {
    return <OffersIndex lang="pt" />;
}
