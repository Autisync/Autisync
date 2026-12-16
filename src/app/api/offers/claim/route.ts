import { NextRequest, NextResponse } from "next/server";
import { CRM_API } from "@/lib/booking";
import { OFFERS } from "@/lib/offers";
import { getRateLimiter } from "@/lib/security/rate-limit";
import { getClientIp, getUserAgent } from "@/lib/security/request-meta";

// Someone asking for one of Autisync's offers on its page (/offers/<slug>,
// /pt/ofertas/<slug>). Sent to the CRM's offer claim, the same one the posts'
// links use, with src=website: the person becomes a client with a deal there,
// the offer's card counts the request, and the reply carries the WhatsApp link.
export async function POST(req: NextRequest) {
    const limit = getRateLimiter().consume(`offer:${getClientIp(req)}`, 5, 10 * 60_000);
    const input = await req.json().catch(() => null);
    const pt = input?.lang === "pt";
    if (!limit.ok) {
        return NextResponse.json({ error: pt ? "Demasiadas tentativas. Espere uns minutos e tente outra vez." : "Too many tries. Please wait a few minutes and try again." }, { status: 429 });
    }
    if (!input || typeof input !== "object") return NextResponse.json({ error: pt ? "Algo correu mal. Tente outra vez." : "Something went wrong. Please try again." }, { status: 400 });
    // Hidden field people never see; bots fill it. Pretend it worked.
    if (String(input.website || "").trim()) return NextResponse.json({ ok: true, whatsappUrl: null }, { status: 201 });

    const offer = OFFERS.find((o) => o.token === input.token);
    if (!offer) return NextResponse.json({ error: pt ? "Esta oferta já não está disponível." : "This offer is no longer available." }, { status: 404 });

    const text = (k: string, max: number) => (typeof input[k] === "string" ? input[k].trim().slice(0, max) : "");
    const lines = [
        text("company", 200) && `${offer.lang === "pt" ? "Empresa" : "Business"}: ${text("company", 200)}`,
        text("ask", 300) && offer.ask && `${offer.ask.label}: ${text("ask", 300)}`,
        text("message", 1000),
        `${offer.lang === "pt" ? "Pedido no site" : "Asked on the website"}: autisync.com${offer.lang === "pt" ? "/pt/ofertas/" : "/offers/"}${offer.slug}`,
    ].filter(Boolean);
    const body = {
        nome: text("name", 200),
        telefone: text("phone", 40),
        email: text("email", 254) || undefined,
        zona: text("area", 200) || undefined,
        mensagem: lines.join("\n"),
        consentimento: input.consent === true,
        novidades: input.news === true,
        src: "website",
        utm_content: text("from", 40) || undefined,
    };

    try {
        const r = await fetch(`${CRM_API}/public/offers/${encodeURIComponent(offer.token)}/claim`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Forwarded-For": getClientIp(req), "User-Agent": getUserAgent(req) },
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(15_000),
        });
        const data = await r.json().catch(() => ({}));
        if (r.ok) return NextResponse.json({ ok: true, whatsappUrl: data.whatsappUrl || null }, { status: 201 });
        const fallback = pt ? "Não conseguimos guardar o pedido. Tente outra vez ou fale connosco no WhatsApp." : "We couldn't save your request. Please try again or message us on WhatsApp.";
        return NextResponse.json({ error: data.error || fallback, code: data.code || null }, { status: r.status >= 400 && r.status < 500 ? r.status : 502 });
    } catch {
        return NextResponse.json({ error: pt ? "O CRM não está a responder. Tente outra vez ou fale connosco no WhatsApp." : "Our system is not answering right now. Please try again or message us on WhatsApp." }, { status: 502 });
    }
}
