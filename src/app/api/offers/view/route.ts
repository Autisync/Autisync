import { NextRequest, NextResponse } from "next/server";
import { CRM_API } from "@/lib/booking";
import { OFFERS } from "@/lib/offers";
import { getRateLimiter } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/request-meta";

// One view of an offer's page on the website, counted on the offer in the CRM
// with where the visitor came from (src: facebook, google, email… or website).
// The page calls it once, after load, only when measurement is allowed.
const SOURCES = new Set(["facebook", "instagram", "google", "social", "website", "email", "whatsapp", "qr"]);

export async function POST(req: NextRequest) {
    const input = await req.json().catch(() => null);
    const offer = OFFERS.find((o) => o.token === input?.token);
    if (!offer) return NextResponse.json({ ok: false }, { status: 404 });
    if (!getRateLimiter().consume(`offer-view:${getClientIp(req)}:${offer.token}`, 3, 30 * 60_000).ok) return NextResponse.json({ ok: true });
    const src = SOURCES.has(String(input?.src)) ? String(input.src) : "website";
    try {
        await fetch(`${CRM_API}/public/offers/${encodeURIComponent(offer.token)}?src=${src}`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
    } catch { /* a missed count is not worth an error */ }
    return NextResponse.json({ ok: true });
}
