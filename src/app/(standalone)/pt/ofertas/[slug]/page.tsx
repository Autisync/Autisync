import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfferLanding, { offerMetadata } from "@/app/components/OfferLanding";
import { findOffer, offersFor } from "@/lib/offers";

// One offer's page (words in lib/offers.ts). Rebuilt hourly so it says
// "ended" on its own once the offer's last day has passed.
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
    return offersFor("pt").map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const offer = findOffer("pt", (await params).slug);
    return offer ? offerMetadata(offer) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const offer = findOffer("pt", (await params).slug);
    if (!offer) notFound();
    return <OfferLanding offer={offer} />;
}
