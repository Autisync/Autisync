import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage, { caseMetadata } from "@/app/components/portfolio/CaseStudyPage";
import { CASES, findCase } from "@/lib/portfolio";
import { CASE_SLUGS } from "@/lib/portfolio-slugs";

// One client's case study (words in lib/portfolio.ts).
export const dynamicParams = false;

export function generateStaticParams() {
    return CASES.map((c) => ({ slug: CASE_SLUGS[c.key].en }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const c = findCase("en", (await params).slug);
    return c ? caseMetadata(c, "en") : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const c = findCase("en", (await params).slug);
    if (!c) notFound();
    return <CaseStudyPage c={c} lang="en" />;
}
