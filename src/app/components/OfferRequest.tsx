"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import BookingWidget from "@/app/components/BookingWidget";
import LegalLink from "@/app/components/LegalLink";
import s from "@/app/(main)/crm/crm.module.css";
import o from "./offers.module.css";

/**
 * The request on an offer's page: name, business, phone, email and the one
 * thing the offer needs (a website or a Google profile to check). It goes to
 * the CRM as a request for that offer (POST /api/offers/claim), then the page
 * opens the calendar with the details already filled in, so the next step is
 * picking a time, not typing everything again. WhatsApp is there for anyone
 * who would rather write.
 *
 * It also counts one view of the page on the offer in the CRM, with where the
 * visitor came from, unless they have switched measurement off.
 */
type Lang = "en" | "pt";

const COPY = {
    en: {
        name: "Your name", company: "Business name", phone: "Phone or WhatsApp", email: "Email", area: "Where is the business?",
        areaOther: "Somewhere else", optional: "optional",
        consent: "I agree that Autisync contacts me about this offer.", news: "Send me Autisync's tips and offers now and then.",
        send: "Ask for the offer", sending: "Sending…",
        needName: "Please add your name.", needPhone: "Please add a phone number we can call.", needConsent: "Please tick the box so we can contact you.",
        needEmail: "That email address doesn't look right.",
        doneTitle: "Got it. Now pick a time.",
        doneText: "Your request is with us. Choose 15 minutes below and we'll go through it together. Your details are already filled in.",
        wa: "Message us on WhatsApp instead", privacyPre: "We use these details only for this offer. ", privacyLink: "How we use your details", privacyHref: "/PrivacyPolicy",
        topic: (t: string) => `Offer: ${t}`,
    },
    pt: {
        name: "O seu nome", company: "Nome da empresa", phone: "Telefone ou WhatsApp", email: "E-mail", area: "Onde fica a empresa?",
        areaOther: "Noutro sítio", optional: "opcional",
        consent: "Aceito que a Autisync me contacte sobre esta oferta.", news: "Quero receber dicas e ofertas da Autisync de vez em quando.",
        send: "Pedir a oferta", sending: "A enviar…",
        needName: "Indique o seu nome, por favor.", needPhone: "Indique um telefone para o contactarmos.", needConsent: "Assinale a caixa para o podermos contactar.",
        needEmail: "Esse e-mail não parece correto.",
        doneTitle: "Recebido. Agora escolha uma hora.",
        doneText: "O seu pedido já está connosco. Escolha 15 minutos aqui em baixo e vemos tudo consigo. Os seus dados já estão preenchidos.",
        wa: "Prefiro falar no WhatsApp", privacyPre: "Usamos estes dados apenas para esta oferta. ", privacyLink: "Como usamos os seus dados", privacyHref: "/pt/privacidade",
        topic: (t: string) => `Oferta: ${t}`,
    },
} as const;

const SOURCES = ["facebook", "instagram", "google", "social", "email", "whatsapp", "qr"];

/** Where this visitor came from: ?src= on the offer's links, else utm_source, else the referrer. */
function arrivedFrom(): string | null {
    try {
        const q = new URLSearchParams(window.location.search);
        const src = (q.get("src") || q.get("utm_source") || "").toLowerCase();
        if (SOURCES.includes(src)) return src;
        const ref = document.referrer || "";
        if (/instagram\.com/.test(ref)) return "instagram";
        if (/facebook\.com|fb\.com/.test(ref)) return "facebook";
        if (/google\./.test(ref)) return "google";
    } catch { /* no window */ }
    return null;
}

/** The same choice the site's analytics honour (SiteAnalytics.tsx). */
function measurementAllowed(): boolean {
    try {
        const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
        if (nav.globalPrivacyControl || nav.doNotTrack === "1") return false;
    } catch { /* carry on */ }
    try { if (localStorage.getItem("autisync_track_ignore") === "1") return false; } catch { /* storage blocked */ }
    return true;
}

export default function OfferRequest({ lang, token, title, area, ask, live }: {
    lang: Lang; token: string; title: string; area: string[];
    ask?: { label: string; placeholder: string }; live: boolean;
}) {
    const t = COPY[lang];
    const from = useMemo(() => (typeof window !== "undefined" ? arrivedFrom() : null), []);
    const counted = useRef(false);
    const [f, setF] = useState({ name: "", company: "", phone: "", email: "", area: "", ask: "", consent: false, news: false, website: "" });
    const [err, setErr] = useState<Partial<Record<"name" | "phone" | "email" | "consent" | "form", string>>>({});
    const [busy, setBusy] = useState(false);
    const [done, setDone] = useState<{ whatsappUrl: string | null } | null>(null);
    const doneRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (counted.current || !measurementAllowed()) return;
        counted.current = true;
        void fetch("/api/offers/view", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, src: from || "website" }), keepalive: true }).catch(() => undefined);
    }, [token, from]);

    useEffect(() => { if (done) doneRef.current?.focus(); }, [done]);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const next: typeof err = {};
        if (f.name.trim().length < 2) next.name = t.needName;
        if (f.phone.replace(/\D/g, "").length < 7) next.phone = t.needPhone;
        if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) next.email = t.needEmail;
        if (!f.consent) next.consent = t.needConsent;
        setErr(next);
        if (Object.keys(next).length) return;
        setBusy(true);
        try {
            const r = await fetch("/api/offers/claim", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...f, token, lang, from: from || undefined }),
            });
            const data = await r.json().catch(() => ({}));
            if (!r.ok) { setErr({ form: data.error || (lang === "pt" ? "Não conseguimos enviar. Tente outra vez." : "We couldn't send that. Please try again.") }); return; }
            setDone({ whatsappUrl: data.whatsappUrl || null });
        } catch {
            setErr({ form: lang === "pt" ? "Sem ligação. Tente outra vez." : "No connection. Please try again." });
        } finally {
            setBusy(false);
        }
    };

    if (!live) {
        // The offer ended: the calendar still books a call, without the offer.
        return <BookingWidget lang={lang} preferMinutes={15} track={{ source: from || "website", medium: "offer_page", campaign: `offer-${token}` }} />;
    }

    if (done) {
        return (
            <div className={o.done}>
                <div ref={doneRef} tabIndex={-1} className={o.done} style={{ outline: "none" }}>
                    <h3 className={s.doneTitle}>{t.doneTitle}</h3>
                    <p className={s.muted}>{t.doneText}</p>
                    {done.whatsappUrl ? (
                        <div className={o.doneRow}>
                            <a className={`${s.btn} ${o.wa}`} href={done.whatsappUrl} target="_blank" rel="noopener noreferrer" data-track={`WhatsApp (offer) · ${token}`}>{t.wa}</a>
                        </div>
                    ) : null}
                </div>
                <BookingWidget
                    lang={lang}
                    preferMinutes={15}
                    prefill={{ name: f.name, email: f.email, phone: f.phone, company: f.company, topic: [t.topic(title), f.ask && `${ask?.label}: ${f.ask}`].filter(Boolean).join("\n") }}
                    track={{ source: from || "website", medium: "offer_page", campaign: `offer-${token}` }}
                />
            </div>
        );
    }

    const fieldErr = (k: keyof typeof err) => (err[k] ? <span className={s.fieldErr} id={`of-${k}-err`}>{err[k]}</span> : null);
    return (
        <form className={`${s.card} ${o.form}`} onSubmit={submit} noValidate>
            <div className={s.row}>
                <label className={s.field}><span className={s.label}>{t.name}</span>
                    <input className={s.input} autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!err.name} aria-describedby={err.name ? "of-name-err" : undefined} />
                    {fieldErr("name")}
                </label>
                <label className={s.field}><span className={s.label}>{t.company} <span className={s.opt}>({t.optional})</span></span>
                    <input className={s.input} autoComplete="organization" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} />
                </label>
            </div>
            <div className={s.row}>
                <label className={s.field}><span className={s.label}>{t.phone}</span>
                    <input className={s.input} type="tel" autoComplete="tel" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} aria-invalid={!!err.phone} aria-describedby={err.phone ? "of-phone-err" : undefined} />
                    {fieldErr("phone")}
                </label>
                <label className={s.field}><span className={s.label}>{t.email} <span className={s.opt}>({t.optional})</span></span>
                    <input className={s.input} type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!err.email} aria-describedby={err.email ? "of-email-err" : undefined} />
                    {fieldErr("email")}
                </label>
            </div>
            {ask ? (
                <label className={s.field}><span className={s.label}>{ask.label} <span className={s.opt}>({t.optional})</span></span>
                    <input className={s.input} placeholder={ask.placeholder} value={f.ask} onChange={(e) => setF({ ...f, ask: e.target.value })} />
                </label>
            ) : null}
            {area.length ? (
                <label className={s.field}><span className={s.label}>{t.area} <span className={s.opt}>({t.optional})</span></span>
                    <select className={s.input} value={f.area} onChange={(e) => setF({ ...f, area: e.target.value })}>
                        <option value="">—</option>
                        {area.map((a) => <option key={a} value={a}>{a}</option>)}
                        <option value={t.areaOther}>{t.areaOther}</option>
                    </select>
                </label>
            ) : null}
            <div className={s.honeypot} aria-hidden="true">
                <label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} /></label>
            </div>
            <label className={s.consent}>
                <input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} aria-invalid={!!err.consent} aria-describedby={err.consent ? "of-consent-err" : undefined} />
                <span>{t.consent}</span>
            </label>
            {fieldErr("consent")}
            <label className={s.consent}>
                <input type="checkbox" checked={f.news} onChange={(e) => setF({ ...f, news: e.target.checked })} />
                <span>{t.news}</span>
            </label>
            {err.form ? <p className={s.formErr} role="alert">{err.form}</p> : null}
            <div>
                <button className={`${s.btn} ${s.btnGold}`} type="submit" disabled={busy}>{busy ? t.sending : t.send}</button>
            </div>
            <p className={o.small}>{t.privacyPre}<LegalLink href={t.privacyHref}>{t.privacyLink}</LegalLink></p>
        </form>
    );
}
