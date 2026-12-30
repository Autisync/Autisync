import type { Metadata } from "next";
import { alternatesFor } from "@/lib/i18n/routes";
import PortfolioIndex from "@/app/components/portfolio/PortfolioIndex";

export const metadata: Metadata = {
    title: "Portfolio: client case studies",
    description:
        "What our clients needed and what we built: websites, brand identities and IT systems for companies in Angola, Namibia, the UK and beyond.",
    alternates: alternatesFor("/portfolio", "en"),
    openGraph: {
        title: "Autisync portfolio: client case studies",
        description: "What our clients needed and what we built: websites, brand identities and IT systems.",
        url: "https://www.autisync.com/portfolio",
        images: [{ url: "/og-image.png" }],
    },
};

export default function PortfolioPage() {
    return <PortfolioIndex lang="en" />;
}
