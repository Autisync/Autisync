/**
 * Autisync's own offers, one page each on the website (/offers/<slug> and
 * /pt/ofertas/<slug>).
 *
 * Every offer here is also an offer in the Autisync CRM (Social → Offers),
 * where it was written and posted to Facebook, Instagram and Google. `token`
 * is the CRM's id for it: the page counts its views there and sends its
 * requests there (POST /api/public/offers/<token>/claim, src=website), so the
 * CRM's Offers card shows every request, from the posts and from here, in one
 * place. Change an offer in both places, or retire it here when it ends.
 *
 * The words are the CRM's words. Nothing here promises more than the offer
 * does: no prices, no percentages, no results.
 */

export type OfferLang = "en" | "pt";

export interface SiteOffer {
    slug: string;
    lang: OfferLang;
    /** The CRM offer's token (book.autisync.com/apps/offer/<token>). */
    token: string;
    /** The same offer in the other language, for the language switch. */
    twin: string;
    kind: "crm" | "website" | "google" | "receptionist";
    title: string;
    details: string;
    terms: string;
    /** Where the posts aimed it. Businesses anywhere else can still ask. */
    area: string[];
    startsOn: string;
    endsOn: string;
    image: string;
    /** The three steps, in order: what happens after someone asks. */
    steps: [string, string, string];
    /** What the person gets, in plain words. */
    includes: string[];
    /** The extra field this offer needs (a site to check, a Google profile to check). */
    ask?: { label: string; placeholder: string };
}

const PT_AREA = ["Porto", "Lisboa", "Luanda"];
const EN_AREA = ["Liverpool", "London", "Southampton"];
const STARTS = "2026-12-15";
const ENDS = "2027-01-31";

export const OFFERS: SiteOffer[] = [
    {
        slug: "crm-primeiro-mes-gratis", lang: "pt", token: "DEXtaQlo0ae0LqfH", twin: "crm-first-month-free", kind: "crm",
        title: "1.º mês grátis no CRM Autisync",
        details: "Clientes, marcações online, WhatsApp, faturas e avaliações num só sítio. Experimente o primeiro mês sem pagar e veja quanto tempo poupa.",
        terms: "Para empresas que se tornem clientes Autisync até 31 de janeiro de 2027.",
        area: PT_AREA, startsOn: STARTS, endsOn: ENDS, image: "/offers/crm.webp",
        includes: ["Clientes e contactos num só sítio", "Marcações online, com lembretes", "WhatsApp, e-mail e redes sociais numa caixa", "Faturas e pedidos de avaliação"],
        steps: [
            "Deixe o nome e o contacto. Demora um minuto.",
            "Marque 15 minutos: mostramos o CRM com um negócio como o seu.",
            "Se fizer sentido, começa, e o primeiro mês não paga.",
        ],
    },
    {
        slug: "crm-first-month-free", lang: "en", token: "dSV8ApOanc8tRAQS", twin: "crm-primeiro-mes-gratis", kind: "crm",
        title: "First month free on the Autisync CRM",
        details: "Clients, online booking, WhatsApp, invoices and reviews in one place. Try the first month without paying and see how much time it saves.",
        terms: "For businesses that become Autisync clients by 31 January 2027.",
        area: EN_AREA, startsOn: STARTS, endsOn: ENDS, image: "/offers/crm-en.webp",
        includes: ["Clients and contacts in one place", "Online booking, with reminders", "WhatsApp, email and social messages in one inbox", "Invoices and review requests"],
        steps: [
            "Leave your name and number. It takes a minute.",
            "Book 15 minutes: we show you the CRM set up for a business like yours.",
            "If it suits you, you start, and the first month is free.",
        ],
    },
    {
        slug: "analise-site-gratis", lang: "pt", token: "UNVc_bHUPIu1QX-n", twin: "free-website-check", kind: "website",
        title: "Análise grátis ao seu site",
        details: "Vemos o seu site atual e dizemos-lhe o que está a fazer perder clientes: velocidade, telemóvel, Google e pedidos de contacto. Sem compromisso.",
        terms: "Uma análise por empresa.",
        area: PT_AREA, startsOn: STARTS, endsOn: ENDS, image: "/offers/site.webp",
        includes: ["Velocidade, medida no telemóvel", "Como se vê e se usa no telemóvel", "Como aparece no Google", "Se os pedidos de contacto chegam a alguém"],
        ask: { label: "Endereço do seu site", placeholder: "www.asuaempresa.pt" },
        steps: [
            "Deixe o seu contacto e o endereço do site.",
            "Vemos o site antes de falarmos.",
            "Em 15 minutos mostramos o que encontrámos e o que mudar primeiro.",
        ],
    },
    {
        slug: "free-website-check", lang: "en", token: "UXEQKo7JuME7NLbS", twin: "analise-site-gratis", kind: "website",
        title: "Free website check",
        details: "We look at your current website and tell you what is losing you customers: speed, phones, Google and enquiry forms. No obligation.",
        terms: "One check per business.",
        area: EN_AREA, startsOn: STARTS, endsOn: ENDS, image: "/offers/site-en.webp",
        includes: ["Speed, measured on a phone", "How it looks and works on a phone", "How it shows up on Google", "Whether enquiries reach anyone"],
        ask: { label: "Your website address", placeholder: "www.yourbusiness.co.uk" },
        steps: [
            "Leave your details and your website address.",
            "We look at the site before we talk.",
            "In 15 minutes we show you what we found and what to fix first.",
        ],
    },
    {
        slug: "analise-perfil-google-gratis", lang: "pt", token: "MZ4m6NWGtlgEfL_Q", twin: "free-google-profile-check", kind: "google",
        title: "Análise grátis ao seu perfil no Google",
        details: "Revemos o seu perfil no Google (fotografias, horário, serviços, avaliações e publicações) e dizemos-lhe o que mudar para aparecer mais no Maps.",
        terms: "Uma análise por empresa.",
        area: PT_AREA, startsOn: STARTS, endsOn: ENDS, image: "/offers/google.webp",
        includes: ["Fotografias e horário", "Serviços e categorias", "Avaliações e respostas", "Publicações e ofertas"],
        ask: { label: "Nome da empresa no Google (ou link do Maps)", placeholder: "Ex.: Café Central, Porto" },
        steps: [
            "Deixe o seu contacto e o nome da empresa no Google.",
            "Revemos o perfil antes de falarmos.",
            "Em 15 minutos dizemos o que mudar para aparecer mais no Maps.",
        ],
    },
    {
        slug: "free-google-profile-check", lang: "en", token: "I6nsWugpt5f5kjQw", twin: "analise-perfil-google-gratis", kind: "google",
        title: "Free Google Business Profile check",
        details: "We review your Google profile (photos, hours, services, reviews and posts) and tell you what to change to show up more on Maps.",
        terms: "One check per business.",
        area: EN_AREA, startsOn: STARTS, endsOn: ENDS, image: "/offers/google-en.webp",
        includes: ["Photos and opening hours", "Services and categories", "Reviews and replies", "Posts and offers"],
        ask: { label: "Your business name on Google (or the Maps link)", placeholder: "e.g. Central Café, Liverpool" },
        steps: [
            "Leave your details and your business name on Google.",
            "We review the profile before we talk.",
            "In 15 minutes we tell you what to change to show up more on Maps.",
        ],
    },
    {
        slug: "rececionista-ia-instalacao-gratis", lang: "pt", token: "4uURg9FPpfPsccAD", twin: "ai-receptionist-free-setup", kind: "receptionist",
        title: "Rececionista com IA: instalação grátis",
        details: "Atende as chamadas perdidas e as mensagens do WhatsApp, faz marcações e regista cada contacto no CRM. Peça uma demonstração; a instalação fica por nossa conta.",
        terms: "Para empresas que adiram até 31 de janeiro de 2027.",
        area: PT_AREA, startsOn: STARTS, endsOn: ENDS, image: "/offers/rececionista.webp",
        includes: ["Responde às chamadas que não atende", "Responde no WhatsApp", "Marca na sua agenda", "Cada contacto fica no CRM"],
        steps: [
            "Deixe o nome e o contacto.",
            "Marque 15 minutos e veja uma demonstração com o seu tipo de negócio.",
            "Se aderir até 31 de janeiro, a instalação fica por nossa conta.",
        ],
    },
    {
        slug: "ai-receptionist-free-setup", lang: "en", token: "T-LKMJDAAt45Vqvn", twin: "rececionista-ia-instalacao-gratis", kind: "receptionist",
        title: "AI receptionist: free setup",
        details: "Answers missed calls and WhatsApp messages, books appointments and logs every lead in the CRM. Book a demo and we set it up at no cost.",
        terms: "For businesses that sign up by 31 January 2027.",
        area: EN_AREA, startsOn: STARTS, endsOn: ENDS, image: "/offers/receptionist.webp",
        includes: ["Picks up the calls you miss", "Answers on WhatsApp", "Books into your calendar", "Every enquiry lands in the CRM"],
        steps: [
            "Leave your name and number.",
            "Book 15 minutes and see a demo for your kind of business.",
            "Sign up by 31 January and the setup is on us.",
        ],
    },
];

export const offerPath = (o: Pick<SiteOffer, "lang" | "slug">) => (o.lang === "pt" ? `/pt/ofertas/${o.slug}` : `/offers/${o.slug}`);
export const offersIndexPath = (lang: OfferLang) => (lang === "pt" ? "/pt/ofertas" : "/offers");

export function findOffer(lang: OfferLang, slug: string): SiteOffer | undefined {
    return OFFERS.find((o) => o.lang === lang && o.slug === slug);
}
export function twinOf(o: SiteOffer): SiteOffer | undefined {
    return OFFERS.find((x) => x.slug === o.twin);
}

/** "YYYY-MM-DD" today in Lisbon (the offers end at the end of that day there). */
export function todayIso(): string {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
export const isLive = (o: SiteOffer) => o.endsOn >= todayIso();

export function offersFor(lang: OfferLang): SiteOffer[] {
    return OFFERS.filter((o) => o.lang === lang);
}

export const endsText = (o: SiteOffer) =>
    new Intl.DateTimeFormat(o.lang === "pt" ? "pt-PT" : "en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${o.endsOn}T12:00:00Z`));
