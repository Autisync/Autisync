import type { Metadata } from "next";
import { alternatesFor } from "@/lib/i18n/routes";
import PortfolioIndex from "@/app/components/portfolio/PortfolioIndex";

export const metadata: Metadata = {
    title: "Portfólio: casos de clientes",
    description:
        "O que os nossos clientes precisavam e o que criámos: websites, identidades visuais e sistemas de TI para empresas em Angola, na Namíbia, no Reino Unido e não só.",
    alternates: alternatesFor("/portfolio", "pt"),
    openGraph: {
        title: "Portfólio da Autisync: casos de clientes",
        description: "O que os nossos clientes precisavam e o que criámos: websites, identidades visuais e sistemas de TI.",
        url: "https://www.autisync.com/pt/portfolio",
        locale: "pt_AO",
        images: [{ url: "/og-image.png" }],
    },
};

export default function PortfolioPagePt() {
    return <PortfolioIndex lang="pt" />;
}
