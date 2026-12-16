import Link from "next/link";
import type { Metadata } from "next";
import { Check, FunnelShell } from "@/app/components/FunnelShell";
import { PtFunnelShell } from "@/app/websites/step-inside/PtFunnel";
import OfferRequest from "@/app/components/OfferRequest";
import s from "@/app/(main)/crm/crm.module.css";
import o from "./offers.module.css";
import { BASE_URL } from "@/lib/i18n/routes";
import { type OfferLang, type SiteOffer, endsText, isLive, offerPath, offersFor, offersIndexPath, twinOf } from "@/lib/offers";

/**
 * One of Autisync's offers, on its own page: what it is, until when, what
 * happens next, and the request (which lands in the CRM as a request for
 * that offer, then opens the calendar). Shared by /offers/<slug> and
 * /pt/ofertas/<slug>; the words of the offer are in lib/offers.ts.
 */

const WORDS = {
    en: {
        pill: (d: string) => `Offer · until ${d}`, endedPill: "This offer has ended",
        cta: "Ask for the offer", areaPre: "For businesses in", areaPost: "Somewhere else? Ask anyway.",
        includesH: "What you get", stepsH: "How it works",
        requestEyebrow: "One minute", requestH: "Ask for it here", requestText: "Leave your details and pick a time for a free 15-minute call. Every request is answered by a person.",
        endedText: (d: string) => `This offer ended on ${d}. You can still book a free 15-minute call about the same thing.`,
        terms: "Terms", others: "Other offers", see: "See the offer", all: "All offers",
        quick: "It takes a minute. No card needed.",
    },
    pt: {
        pill: (d: string) => `Oferta · até ${d}`, endedPill: "Esta oferta terminou",
        cta: "Pedir a oferta", areaPre: "Para empresas em", areaPost: "Noutro sítio? Peça na mesma.",
        includesH: "O que inclui", stepsH: "Como funciona",
        requestEyebrow: "Um minuto", requestH: "Peça aqui", requestText: "Deixe os seus dados e escolha uma hora para uma chamada gratuita de 15 minutos. Cada pedido é respondido por uma pessoa.",
        endedText: (d: string) => `Esta oferta terminou a ${d}. Pode marcar na mesma uma chamada gratuita de 15 minutos sobre o assunto.`,
        terms: "Condições", others: "Outras ofertas", see: "Ver a oferta", all: "Todas as ofertas",
        quick: "Demora um minuto. Não pede cartão.",
    },
} as const;

const joinArea = (list: string[], lang: OfferLang) =>
    list.length < 2 ? list.join("") : `${list.slice(0, -1).join(", ")} ${lang === "pt" ? "e" : "and"} ${list[list.length - 1]}`;

export function offerMetadata(offer: SiteOffer): Metadata {
    const url = `${BASE_URL}${offerPath(offer)}`;
    const twin = twinOf(offer);
    const twinUrl = twin ? `${BASE_URL}${offerPath(twin)}` : undefined;
    const en = offer.lang === "en" ? url : twinUrl;
    const pt = offer.lang === "pt" ? url : twinUrl;
    const title = `${offer.title} | Autisync`;
    return {
        title: { absolute: title },
        description: offer.details,
        alternates: { canonical: url, languages: { ...(en ? { en } : {}), ...(pt ? { pt } : {}), ...(en ? { "x-default": en } : {}) } },
        robots: isLive(offer) ? undefined : { index: false, follow: true },
        openGraph: {
            type: "website", url, siteName: "Autisync", title, description: offer.details, locale: offer.lang === "pt" ? "pt_PT" : "en_GB",
            images: [{ url: offer.image, width: 1200, height: 900 }],
        },
        twitter: { card: "summary_large_image", title, description: offer.details, images: [offer.image] },
    };
}

export default function OfferLanding({ offer }: { offer: SiteOffer }) {
    const w = WORDS[offer.lang];
    const live = isLive(offer);
    const ends = endsText(offer);
    const others = offersFor(offer.lang).filter((x) => x.slug !== offer.slug && isLive(x));
    const schema = {
        "@context": "https://schema.org",
        "@type": "Offer",
        name: offer.title,
        description: offer.details,
        url: `${BASE_URL}${offerPath(offer)}`,
        validFrom: offer.startsOn,
        validThrough: `${offer.endsOn}T23:59:59+00:00`,
        availability: live ? "https://schema.org/InStock" : "https://schema.org/Discontinued",
        areaServed: offer.area,
        seller: { "@id": "https://www.autisync.com/#organization" },
    };
    const Shell = offer.lang === "pt" ? PtFunnelShell : FunnelShell;

    return (
        <Shell navCta={live ? w.cta : (offer.lang === "pt" ? "Marcar uma chamada" : "Book a call")} schema={schema}>
            <section className={s.hero}>
                <div className={`${s.wrap} ${o.heroGrid}`}>
                    <div className={s.heroCopy}>
                        <span className={s.pill}><i />{live ? w.pill(ends) : w.endedPill}</span>
                        <h1 className={s.heroTitle}>{offer.title}</h1>
                        <p className={s.lead}>{offer.details}</p>
                        <p className={o.area}>{w.areaPre} <b>{joinArea(offer.area, offer.lang)}</b>. {w.areaPost}</p>
                        {live ? null : <p className={o.ended}>{w.endedText(ends)}</p>}
                        <div className={s.ctaRow}>
                            <a className={`${s.btn} ${s.btnGold}`} href="#book">{live ? w.cta : (offer.lang === "pt" ? "Marcar uma chamada" : "Book a call")}</a>
                        </div>
                        {live ? <p className={s.trust}>{w.quick}</p> : null}
                    </div>
                    <img className={o.heroImg} src={offer.image} alt="" width={1200} height={900} fetchPriority="high" />
                </div>
            </section>

            <section className={`${s.section} ${o.band}`}>
                <div className={`${s.wrap} ${o.twoCol}`}>
                    <div>
                        <h2>{w.includesH}</h2>
                        <ul className={o.list}>
                            {offer.includes.map((x) => <li key={x}><Check />{x}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h2>{w.stepsH}</h2>
                        <ol className={o.steps}>
                            {offer.steps.map((x) => <li key={x}>{x}</li>)}
                        </ol>
                    </div>
                </div>
            </section>

            <section className={`${s.section} ${o.request}`} id="book">
                <div className={`${s.wrap} ${o.requestGrid}`}>
                    <div className={s.head} style={{ margin: 0 }}>
                        <span className={s.eyebrow}>{w.requestEyebrow}</span>
                        <h2>{w.requestH}</h2>
                        <p className={s.muted}>{w.requestText}</p>
                        <p className={o.terms}><b>{w.terms}:</b> {offer.terms}</p>
                    </div>
                    <OfferRequest lang={offer.lang} token={offer.token} title={offer.title} area={offer.area} ask={offer.ask} live={live} />
                </div>
            </section>

            {others.length ? (
                <section className={`${s.section} ${o.band}`}>
                    <div className={s.wrap}>
                        <div className={s.head}>
                            <h2>{w.others}</h2>
                        </div>
                        <OfferCards offers={others} lang={offer.lang} />
                        <p className={o.terms}><Link href={offersIndexPath(offer.lang)}>{w.all}</Link></p>
                    </div>
                </section>
            ) : null}
        </Shell>
    );
}

export function OfferCards({ offers, lang }: { offers: SiteOffer[]; lang: OfferLang }) {
    const w = WORDS[lang];
    return (
        <div className={o.cards}>
            {offers.map((x) => (
                <Link key={x.slug} href={offerPath(x)} className={o.cardLink}>
                    <img src={x.image} alt="" width={1200} height={900} loading="lazy" />
                    <span className={o.cardBody}>
                        <h3>{x.title}</h3>
                        <p>{w.pill(endsText(x))}</p>
                        <span className={o.cardMore}>{w.see}</span>
                    </span>
                </Link>
            ))}
        </div>
    );
}

const INDEX = {
    en: { h: "Offers until 31 January", text: "Four ways to start with Autisync this winter. Each one is a short call first, no obligation to go further.", none: "No offers running right now. Book a free 15-minute call instead.", book: "Book a call" },
    pt: { h: "Ofertas até 31 de janeiro", text: "Quatro formas de começar com a Autisync este inverno. Cada uma começa por uma chamada curta, sem obrigação de avançar.", none: "Sem ofertas a decorrer neste momento. Marque antes uma chamada gratuita de 15 minutos.", book: "Marcar uma chamada" },
} as const;

export function OffersIndex({ lang }: { lang: OfferLang }) {
    const w = INDEX[lang];
    const live = offersFor(lang).filter(isLive);
    const Shell = lang === "pt" ? PtFunnelShell : FunnelShell;
    return (
        <Shell navCta={w.book} hideNav={false}>
            <section className={s.hero}>
                <div className={s.wrap}>
                    <div className={s.heroCopy} style={{ paddingBottom: 40 }}>
                        <h1 className={s.heroTitle}>{w.h}</h1>
                        <p className={s.lead}>{live.length ? w.text : w.none}</p>
                    </div>
                    {live.length ? <OfferCards offers={live} lang={lang} /> : null}
                </div>
            </section>
            <section className={s.section} id="book">
                <div className={s.wrap} style={{ display: "grid", justifyItems: "start", gap: 16 }}>
                    <Link className={`${s.btn} ${s.btnGold}`} href={lang === "pt" ? "/pt/marcar" : "/book"}>{w.book}</Link>
                </div>
            </section>
        </Shell>
    );
}
