import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import { ClosingCall } from "./PortfolioIndex";
import { CASES, SERVICE_LABELS, SERVICE_PATHS, caseClient, caseHref, type CaseStudy, type Lang } from "@/lib/portfolio";
import { CASE_SLUGS } from "@/lib/portfolio-slugs";
import { BASE_URL, alternatesFor, localHref } from "@/lib/i18n/routes";

const T = {
    en: {
        home: "Home", portfolio: "Portfolio", back: "All client work",
        sector: "Sector", location: "Location", year: "Year", services: "Services", visit: "Visit the live website", newTab: "opens in a new tab",
        need: "What the business needed", approach: "What we did", delivered: "What we delivered", value: "What it means for the business", result: "The result",
        nda: "This client is under a confidentiality agreement. We share the scope of the work, but no names, pictures or technical details.",
        next: "Next case study", caseStudy: "case study",
        closing: "Need something similar?",
        closingText: "Tell us about your business in a free 15-minute call. We'll say what we would build and what it would cost. No obligation.",
        wa: (n: string) => `Hi Autisync! I read the ${n} case study and I'd like something similar for my business.`,
    },
    pt: {
        home: "Início", portfolio: "Portfólio", back: "Todos os trabalhos",
        sector: "Setor", location: "Localização", year: "Ano", services: "Serviços", visit: "Visitar o website", newTab: "abre num novo separador",
        need: "O que a empresa precisava", approach: "O que fizemos", delivered: "O que entregámos", value: "O que significa para a empresa", result: "O resultado",
        nda: "Este cliente está abrangido por um acordo de confidencialidade. Partilhamos o âmbito do trabalho, mas não nomes, imagens ou detalhes técnicos.",
        next: "Caso seguinte", caseStudy: "caso de cliente",
        closing: "Precisa de algo semelhante?",
        closingText: "Fale-nos da sua empresa numa chamada gratuita de 15 minutos. Dizemos o que criaríamos e quanto custaria. Sem compromisso.",
        wa: (n: string) => `Olá Autisync! Li o caso «${n}» e gostaria de algo semelhante para a minha empresa.`,
    },
};

export function caseMetadata(c: CaseStudy, lang: Lang): Metadata {
    const title = `${c.client[lang]}: ${T[lang].caseStudy}`;
    const description = `${c.headline[lang]}. ${c.services.map((s) => SERVICE_LABELS[s][lang]).join(", ")}, ${c.location[lang]}.`;
    const image = c.shots[0]
        ? { url: c.shots[0].src, width: c.shots[0].width, height: c.shots[0].height, alt: c.shots[0].alt[lang] }
        : { url: "/og-image.png" };
    return {
        title,
        description,
        alternates: alternatesFor(`/portfolio/${CASE_SLUGS[c.key].en}`, lang),
        openGraph: { type: "article", siteName: "Autisync", locale: lang === "pt" ? "pt_PT" : "en_GB", title, description, url: `${BASE_URL}${caseHref(c.key, lang)}`, images: [image] },
    };
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div>
            <dt className="text-sm text-gray-600">{label}</dt>
            <dd className="mt-1 font-semibold text-gray-900">{children}</dd>
        </div>
    );
}

export default function CaseStudyPage({ c, lang }: { c: CaseStudy; lang: Lang }) {
    const t = T[lang];
    const pt = lang === "pt";
    const next = CASES[(CASES.indexOf(c) + 1) % CASES.length];
    const [cover, ...gallery] = c.shots;
    const inline = "underline decoration-[#B98B2F] decoration-2 underline-offset-4 hover:text-[#7A5A1D]";
    const heading = "text-3xl font-semibold text-gray-800 [text-wrap:balance]";

    return (
        <article lang={lang} className="bg-white">
            <BreadcrumbSchema items={[
                { name: t.home, path: pt ? "/pt" : "/" },
                { name: t.portfolio, path: localHref("/portfolio", pt) },
                { name: caseClient(c, lang), path: caseHref(c.key, lang) },
            ]} />

            <div className={`bg-black pt-28 sm:pt-32 ${cover ? "pb-48 sm:pb-64" : "pb-20"}`}>
                <div className="mx-auto max-w-6xl px-6 lg:px-8">
                    <Link href={localHref("/portfolio", pt)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gray-300 hover:text-white">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />{t.back}
                    </Link>
                    <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-6xl">{c.client[lang]}</h1>
                    <p className="mt-5 max-w-3xl text-xl leading-relaxed text-gray-300 [text-wrap:balance] sm:text-2xl">{c.headline[lang]}</p>
                </div>
            </div>

            {cover && (
                <div className="relative mx-auto -mt-36 max-w-6xl px-6 sm:-mt-48 lg:px-8">
                    <Image src={cover.src} alt={cover.alt[lang]} width={cover.width} height={cover.height} priority sizes="(min-width: 1152px) 1088px, 100vw" className="max-h-[42rem] w-full rounded-2xl object-cover" />
                </div>
            )}

            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-b border-gray-200 py-10 lg:grid-cols-4">
                    <Fact label={t.sector}>{c.sector[lang]}</Fact>
                    <Fact label={t.location}>{c.location[lang]}</Fact>
                    <Fact label={t.year}>{c.years}</Fact>
                    <Fact label={t.services}>
                        {c.services.map((s) => (
                            <Link key={s} href={localHref(SERVICE_PATHS[s], pt)} className={`block w-fit py-1 ${inline}`}>{SERVICE_LABELS[s][lang]}</Link>
                        ))}
                    </Fact>
                </dl>

                {c.confidential && <p className="mt-10 max-w-3xl rounded-xl bg-[#F6EEDD] px-5 py-4 text-gray-800">{t.nda}</p>}

                <section className="grid gap-x-12 gap-y-4 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                    <h2 className={heading}>{t.need}</h2>
                    <p className="max-w-[65ch] text-xl leading-relaxed text-gray-700">{c.need[lang]}</p>
                </section>
            </div>

            <section className="bg-[#F7F5F1] py-16 sm:py-20">
                <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-8 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:px-8">
                    <h2 className={heading}>{t.approach}</h2>
                    <div className="divide-y divide-gray-300">
                        {c.approach.map((a) => (
                            <div key={a.title.en} className="py-7 first:pt-0 last:pb-0">
                                <h3 className="text-xl font-semibold text-gray-900">{a.title[lang]}</h3>
                                <p className="mt-2 max-w-[65ch] text-lg leading-relaxed text-gray-700">{a.text[lang]}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {gallery.length > 0 && (
                <section className="bg-white pt-16 sm:pt-20">
                    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row lg:px-8">
                        {/* Widths follow each picture's shape, so all share one height and none is cropped. */}
                        {gallery.map((s) => (
                            <Image key={s.src} style={{ "--grow": s.width / s.height } as CSSProperties} src={s.src} alt={s.alt[lang]} width={s.width} height={s.height} sizes={gallery.length > 1 ? "(min-width: 768px) 540px, 100vw" : "(min-width: 1152px) 1088px, 100vw"} className="h-auto w-full rounded-2xl ring-1 ring-gray-200 md:w-0 md:min-w-0 md:[flex:var(--grow)_1_0%]" />
                        ))}
                    </div>
                </section>
            )}

            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <section className="grid gap-x-12 gap-y-8 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                    <h2 className={heading}>{t.delivered}</h2>
                    <ul className="grid gap-x-8 gap-y-4 text-lg text-gray-800 sm:grid-cols-2">
                        {c.delivered[lang].map((d) => (
                            <li key={d} className="flex gap-3">
                                <Check className="mt-1 h-5 w-5 flex-none text-[#B28228]" aria-hidden="true" />{d}
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            <section className="bg-[#1C1C1C] py-16 text-white sm:py-20">
                <div className="mx-auto max-w-6xl px-6 lg:px-8">
                    <h2 className="text-lg font-semibold text-gray-300">{c.result ? t.result : t.value}</h2>
                    <p className="mt-4 max-w-4xl text-3xl font-semibold leading-snug [text-wrap:balance] sm:text-4xl">{(c.result ?? c.value)[lang]}</p>
                    {c.url && (
                        <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-[#c99a3c] decoration-2 underline-offset-4 hover:text-[#c99a3c]">
                            {t.visit}<span className="sr-only"> ({t.newTab})</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                    )}
                </div>
            </section>

            <ClosingCall lang={lang} title={t.closing} text={t.closingText} waText={t.wa(c.client[lang])} waRef={`WEB-${CASE_SLUGS[c.key][lang]}`.slice(0, 32)} />

            <nav aria-label={t.next} className="border-t border-gray-200 bg-white">
                <Link href={caseHref(next.key, lang)} className="group mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 pt-10 pb-28 sm:pb-36 lg:px-8">
                    <span>
                        <span className="block text-sm text-gray-600">{t.next}</span>
                        <span className="mt-1 block text-2xl font-semibold text-gray-900 group-hover:text-[#7A5A1D]">{next.client[lang]}</span>
                    </span>
                    <ArrowRight className="h-6 w-6 flex-none text-[#B28228] transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
                </Link>
            </nav>
        </article>
    );
}
