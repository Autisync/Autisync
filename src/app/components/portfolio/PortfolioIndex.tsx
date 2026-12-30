import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ClientList, { type ClientRow } from "./ClientList";
import { CASES, CLIENTS, SERVICE_LABELS, caseClient, caseHref, type CaseStudy, type Lang, type Service } from "@/lib/portfolio";
import { BASE_URL, localHref } from "@/lib/i18n/routes";
import { siteStats } from "@/lib/site-stats";
import { waLink } from "@/lib/whatsapp";

const T = {
    en: {
        h1: "Work that helps companies win trust",
        intro: "Websites, brands and IT for businesses in Angola, Namibia, the UK and beyond. See what each client needed and what we built.",
        book: "Book a free 15-minute call",
        seeAll: "See all clients",
        featured: "Client stories",
        read: "Read the case study",
        itTitle: "IT and security work",
        itText: "Some clients trust us with systems they prefer to keep private. We don't name them, but we can tell you what we did.",
        all: "Every client in this portfolio",
        allText: "Choose a service to see the work closest to what you need.",
        closing: `${siteStats.projects}+ projects for ${siteStats.clients}+ clients in ${siteStats.countries} countries`,
        closingText: "Tell us what your business needs. In 15 minutes we'll say what we would build, and point you to the client most like you.",
        whatsapp: "Ask on WhatsApp",
        waText: "Hi Autisync! I've seen your portfolio and I'd like to talk about a project.",
        schemaDesc: "Client case studies by Autisync: websites, brand identities and IT systems.",
    },
    pt: {
        h1: "Trabalho que ajuda empresas a ganhar confiança",
        intro: "Websites, marcas e TI para empresas em Angola, na Namíbia, no Reino Unido e não só. Veja o que cada cliente precisava e o que criámos.",
        book: "Marcar uma chamada gratuita de 15 minutos",
        seeAll: "Ver todos os clientes",
        featured: "Histórias de clientes",
        read: "Ver o caso",
        itTitle: "Trabalho de TI e segurança",
        itText: "Alguns clientes confiam-nos sistemas que preferem manter privados. Não dizemos quem são, mas podemos contar o que fizemos.",
        all: "Todos os clientes deste portfólio",
        allText: "Escolha um serviço para ver o trabalho mais próximo do que precisa.",
        closing: `Mais de ${siteStats.projects} projetos para mais de ${siteStats.clients} clientes em ${siteStats.countries} países`,
        closingText: "Diga-nos do que a sua empresa precisa. Em 15 minutos dizemos o que criaríamos e mostramos-lhe o cliente mais parecido consigo.",
        whatsapp: "Perguntar no WhatsApp",
        waText: "Olá Autisync, vi o vosso portfólio e gostaria de falar sobre um projeto.",
        schemaDesc: "Casos de clientes da Autisync: websites, identidades visuais e sistemas de TI.",
    },
};

export const goldButton = "fx-btn inline-flex min-h-11 items-center rounded-md bg-[var(--autisync-gold,#B98B2F)] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1C1C1C]";

function Featured({ c, lang, sizes, ratio, className = "", priority }: {
    c: CaseStudy; lang: Lang; sizes: string; ratio: string; className?: string; priority?: boolean;
}) {
    const shot = c.shots[0];
    return (
        <article className={className}>
            <Link href={caseHref(c.key, lang)} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B98B2F]">
                <div className={`relative overflow-hidden rounded-2xl bg-gray-200 ${ratio}`}>
                    <Image src={shot.src} alt={shot.alt[lang]} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.02] motion-reduce:transform-none" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-gray-900">{c.client[lang]}</h3>
                <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-gray-700">{c.headline[lang]}</p>
                <p className="mt-2 text-sm text-gray-600">{c.sector[lang]}, {c.location[lang]}</p>
                <span className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gray-900 underline decoration-[#B98B2F] decoration-2 underline-offset-4 group-hover:text-[#7A5A1D]">
                    {T[lang].read}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
                </span>
            </Link>
        </article>
    );
}

export default function PortfolioIndex({ lang }: { lang: Lang }) {
    const t = T[lang];
    const pt = lang === "pt";
    const [first, second, third, fourth] = CASES.filter((c) => !c.confidential);
    const it = CASES.filter((c) => c.confidential);
    const services = (Object.keys(SERVICE_LABELS) as Service[]).map((key) => ({ key, label: SERVICE_LABELS[key][lang] }));
    const rows: ClientRow[] = CLIENTS.map((c) => ({
        name: c.name[lang],
        sector: c.sector[lang],
        location: c.location[lang],
        summary: c.summary[lang],
        services: c.services,
        serviceNames: c.services.map((s) => SERVICE_LABELS[s][lang]).join(", "),
        logo: c.logo,
        url: c.url,
        caseHref: c.caseKey && caseHref(c.caseKey, lang),
        confidential: it.some((x) => x.key === c.caseKey),
    }));
    const schema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: pt ? "Portfólio da Autisync" : "Autisync Portfolio",
        url: `${BASE_URL}${localHref("/portfolio", pt)}`,
        inLanguage: lang,
        description: t.schemaDesc,
        mainEntity: {
            "@type": "ItemList",
            itemListElement: CASES.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: caseClient(c, lang), url: `${BASE_URL}${caseHref(c.key, lang)}` })),
        },
    };

    return (
        <div lang={lang} className="bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <section className="bg-black pt-32 pb-48 sm:pt-40 sm:pb-64">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-6xl">{t.h1}</h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">{t.intro}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <Link href={localHref("/book", pt)} className={goldButton}>{t.book}</Link>
                        <a href="#clients" className="inline-flex min-h-11 items-center text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">{t.seeAll}</a>
                    </div>
                </div>
            </section>

            <section className="flow-root bg-white pb-20" aria-labelledby="featured">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 id="featured" className="sr-only">{t.featured}</h2>
                    <Featured c={first} lang={lang} priority sizes="(min-width: 1280px) 1216px, 100vw" ratio="aspect-[4/3] sm:aspect-[2/1]" className="relative -mt-32 sm:-mt-44" />
                    <div className="mt-16 grid gap-x-10 gap-y-16 lg:grid-cols-12">
                        <Featured c={second} lang={lang} sizes="(min-width: 1024px) 700px, 100vw" ratio="aspect-[4/3] lg:aspect-auto lg:h-[26rem]" className="lg:col-span-7" />
                        <Featured c={third} lang={lang} sizes="(min-width: 1024px) 620px, 100vw" ratio="aspect-[4/3] lg:aspect-auto lg:h-[26rem]" className="lg:col-span-5" />
                        <Featured c={fourth} lang={lang} sizes="(min-width: 1280px) 1216px, 100vw" ratio="aspect-[4/3] sm:aspect-[21/9]" className="lg:col-span-12" />
                    </div>
                </div>
            </section>

            <section className="bg-[#1C1C1C] py-20 text-white">
                <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:px-8">
                    <div>
                        <h2 className="text-3xl font-semibold [text-wrap:balance]">{t.itTitle}</h2>
                        <p className="mt-4 max-w-[48ch] leading-relaxed text-gray-300">{t.itText}</p>
                    </div>
                    <ul className="divide-y divide-white/15 border-y border-white/15">
                        {it.map((c) => (
                            <li key={c.key}>
                                <Link href={caseHref(c.key, lang)} className="group flex items-start justify-between gap-6 py-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c99a3c]">
                                    <span>
                                        <span className="block text-xl font-semibold leading-snug [text-wrap:balance] group-hover:text-[#c99a3c] sm:text-2xl">{c.headline[lang]}</span>
                                        <span className="mt-2 block text-sm text-gray-300">{caseClient(c, lang)}, {c.location[lang]}</span>
                                    </span>
                                    <ArrowRight className="mt-1.5 h-5 w-5 flex-none text-[#c99a3c] transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section id="clients" className="scroll-mt-20 bg-[#F7F5F1] py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="text-4xl font-bold tracking-tight text-gray-800 [text-wrap:balance] sm:text-5xl">{t.all}</h2>
                    <p className="mt-4 mb-8 max-w-2xl text-lg leading-relaxed text-gray-600">{t.allText}</p>
                    <ClientList rows={rows} services={services} lang={lang} />
                </div>
            </section>

            <ClosingCall lang={lang} title={t.closing} text={t.closingText} waText={t.waText} waRef="WEB-portfolio" />
        </div>
    );
}

/** The one action, at the end of the portfolio and of every case study. */
export function ClosingCall({ lang, title, text, waText, waRef }: { lang: Lang; title: string; text: string; waText: string; waRef: string }) {
    const t = T[lang];
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
                <h2 className="text-3xl font-semibold text-gray-800 [text-wrap:balance] sm:text-4xl">{title}</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">{text}</p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                    <Link href={localHref("/book", lang === "pt")} className={goldButton}>{t.book}</Link>
                    <a href={waLink(waText, waRef)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-gray-800 underline decoration-[#B98B2F] decoration-2 underline-offset-4 hover:text-[#7A5A1D]">{t.whatsapp}</a>
                </div>
            </div>
        </section>
    );
}
