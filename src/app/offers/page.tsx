import type { Metadata } from "next";
import { OffersIndex } from "@/app/components/OfferLanding";
import { BASE_URL } from "@/lib/i18n/routes";

// Autisync's offers that are running (lib/offers.ts), one card each.
export const revalidate = 3600;
const TITLE = "Autisync offers until 31 January";
const DESCRIPTION = "Free first month on the CRM, a free website check, a free Google profile check and free AI receptionist setup. Each starts with a free 15-minute call.";

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: `${BASE_URL}/offers`, languages: { en: `${BASE_URL}/offers`, pt: `${BASE_URL}/pt/ofertas`, "x-default": `${BASE_URL}/offers` } },
    openGraph: { type: "website", url: `${BASE_URL}/offers`, siteName: "Autisync", locale: "en_GB", title: TITLE, description: DESCRIPTION, images: [{ url: "/og-image.png" }] },
};

export default function Page() {
    return <OffersIndex lang="en" />;
}
