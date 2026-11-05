import type { Metadata } from "next";
import Link from "next/link";

/**
 * /securevoult — SecureVoult, Autisync's password manager (vault.autisync.com).
 *
 * Only what SecureVoult does today: zero-knowledge vault (Argon2id + AES-256-GCM
 * on the device), extension that fills only on the real site, passkeys saved by
 * the extension, Windows Hello / Touch ID unlock, two-step sign-in, Recovery Kit,
 * leaked-password checks with a fix guide, encrypted files up to 25 MB, imports
 * from other managers, security log with email alerts, Docker self-hosting.
 * No testimonials or user numbers until there are real ones to show.
 */

const URL = "https://www.autisync.com/securevoult";
const APP = "https://vault.autisync.com";
const TITLE = "SecureVoult — the private password manager from Autisync";
const DESCRIPTION =
    "Passwords, 2FA codes, passkeys, cards, bank details and files, encrypted on your device before they reach a server. For you and your team, from £0.";

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: "en_GB", type: "website", images: [`${APP}/og-image.png`] },
};

const primaryBtn = "rounded-md bg-[#1C1C1C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B28228] transition";
const secondaryBtn = "rounded-md px-5 py-3 text-sm font-semibold text-gray-800 ring-1 ring-gray-300 hover:ring-[#B28228] transition";

const features = [
    { t: "Locked on your device", d: "Your master password turns into a key on your own device (Argon2id), and everything is locked with AES-256-GCM before it is sent. We only ever store the locked copy." },
    { t: "Fills in on the real site only", d: "The browser extension matches each login to its own website, so a look-alike phishing page gets nothing. It saves new logins and fills 2FA codes too." },
    { t: "Passkeys, kept in your vault", d: "When a site offers a passkey, SecureVoult can save it and sign you in with it on any of your devices." },
    { t: "Windows Hello and Touch ID", d: "Unlock with your fingerprint or face, or stay unlocked for up to 30 days on a computer only you use." },
    { t: "Leaked passwords, fixed step by step", d: "Every password is checked privately against known breaches. For each problem you get a new password and a link to change it." },
    { t: "More than passwords", d: "2FA codes, cards, bank details, IDs, Wi-Fi, notes and files up to 25 MB, all encrypted the same way." },
];

const business = [
    { t: "A security log you can read", d: "Who signed in, from which device and address, and what changed. Serious events are emailed to you straight away." },
    { t: "Two-step sign-in and Recovery Kit", d: "Authenticator-app codes for every account, and a printable recovery key so a forgotten master password isn't the end." },
    { t: "On your own server, if you need it", d: "For companies that must keep everything in-house, SecureVoult runs in Docker on your own server, with the same apps and extension." },
    { t: "Moving in takes an afternoon", d: "Import from NordPass, 1Password, Bitwarden, LastPass, Dashlane, Proton Pass, Chrome or Firefox. Import twice and nothing is duplicated." },
];

const prices = [
    { n: "Free", p: "£0", d: "Up to 50 items, 2 devices, 100 MB of files." },
    { n: "Pro", p: "£6/month", d: "Unlimited items and devices, passkeys, 1 GB of files. £58 a year." },
    { n: "Company", p: "£8/user/month", d: "Admin console, security log with email alerts, team invites, 5 GB of files. £77 a year per user." },
];

const faq = [
    { q: "Can Autisync see my passwords?", a: "No. Your vault is locked and unlocked on your own device. Our server only ever holds the locked copy, and your master password never leaves your device." },
    { q: "What if I forget my master password?", a: "Every account gets a Recovery Kit with a recovery key that lets you set a new master password. Without the master password or the key, nobody can open the vault, us included." },
    { q: "Can we run it on our own server?", a: "Yes. For companies that need to keep everything in-house, we set SecureVoult up on your server (Docker) and keep it updated with you. Ask us for a quote." },
    { q: "Does it work on my phone?", a: "Yes, in the browser on any phone today. The browser extension works in Chrome, Edge, Brave and other Chromium browsers." },
];

const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "SecureVoult",
        applicationCategory: "SecurityApplication",
        operatingSystem: "Web, Windows, macOS, Android, iOS (browser), Chromium browsers (extension)",
        url: APP,
        publisher: { "@id": "https://www.autisync.com/#organization" },
        description: DESCRIPTION,
        offers: [
            { "@type": "Offer", name: "Free", price: 0, priceCurrency: "GBP" },
            { "@type": "Offer", name: "Pro", price: 6, priceCurrency: "GBP" },
            { "@type": "Offer", name: "Company (per user)", price: 8, priceCurrency: "GBP" },
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: "en-GB",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
];

export default function SecureVoultPage() {
    return (
        <div lang="en-GB" className="bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            {/* Hero */}
            <section className="px-6 pt-32 pb-16 mx-auto max-w-5xl lg:px-8 sm:pt-40">
                <p className="text-sm font-semibold text-[#B28228]">SecureVoult · Password manager from Autisync</p>
                <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl [text-wrap:balance]">
                    A private vault for everything you log in with.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
                    Passwords, 2FA codes, passkeys, cards, bank details and documents, locked on your device before they ever reach a
                    server. Unlock with Windows Hello. Fill in on the real site, and only there.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-10">
                    <a href={APP} className={primaryBtn}>Create your free vault</a>
                    <a href={`${APP}/#tour`} className={secondaryBtn}>Watch the 75-second tour</a>
                    <Link href="/contact" className="text-sm font-semibold text-[#B28228] hover:underline">For your company: talk to us →</Link>
                </div>
                <p className="mt-4 text-sm text-gray-500">Free for up to 50 items. No card needed.</p>
            </section>

            {/* Video */}
            <section aria-label="SecureVoult tour" className="px-6 pb-20 mx-auto max-w-5xl lg:px-8">
                <div className="overflow-hidden rounded-2xl bg-[#111] ring-1 ring-gray-200 shadow-xl">
                    <video className="w-full aspect-video" controls preload="none" poster={`${APP}/media/vsl-poster.jpg`} playsInline>
                        <source src={`${APP}/media/securevoult-vsl.mp4`} type="video/mp4" />
                        <source src={`${APP}/media/securevoult-vsl.webm`} type="video/webm" />
                    </video>
                </div>
            </section>

            {/* Features */}
            <section aria-labelledby="sv-features" className="py-20 bg-gray-50">
                <div className="px-6 mx-auto max-w-6xl lg:px-8">
                    <h2 id="sv-features" className="text-3xl font-semibold text-gray-800 [text-wrap:balance]">What it does for you</h2>
                    <div className="grid gap-x-10 gap-y-8 mt-10 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((f) => (
                            <div key={f.t}>
                                <h3 className="font-semibold text-gray-800">{f.t}</h3>
                                <p className="mt-2 text-sm leading-6 text-gray-600">{f.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Business */}
            <section aria-labelledby="sv-business" className="px-6 py-20 mx-auto max-w-5xl lg:px-8">
                <p className="text-sm font-semibold text-[#B28228]">For teams and companies</p>
                <h2 id="sv-business" className="mt-2 text-3xl font-semibold text-gray-800 [text-wrap:balance]">Safe for your company, and you can see that it is</h2>
                <div className="grid gap-8 mt-10 sm:grid-cols-2">
                    {business.map((b) => (
                        <div key={b.t} className="rounded-2xl p-6 ring-1 ring-gray-200">
                            <h3 className="font-semibold text-gray-800">{b.t}</h3>
                            <p className="mt-2 text-sm leading-6 text-gray-600">{b.d}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Prices */}
            <section aria-labelledby="sv-prices" className="py-20 bg-gray-50">
                <div className="px-6 mx-auto max-w-5xl lg:px-8">
                    <h2 id="sv-prices" className="text-3xl font-semibold text-gray-800">What it costs</h2>
                    <div className="grid gap-6 mt-8 sm:grid-cols-3">
                        {prices.map((p) => (
                            <div key={p.n} className={"rounded-2xl bg-white p-6 ring-1 " + (p.n === "Pro" ? "ring-2 ring-[#B28228]" : "ring-gray-200")}>
                                <h3 className="font-semibold text-gray-800">{p.n}</h3>
                                <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 tabular-nums">{p.p}</p>
                                <p className="mt-2 text-sm text-gray-600">{p.d}</p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 text-sm text-gray-600">Enterprise and self-hosted on your own server: priced in a proposal, before you decide.</p>
                </div>
            </section>

            {/* FAQ */}
            <section aria-labelledby="sv-faq" className="px-6 py-20 mx-auto max-w-3xl lg:px-8">
                <h2 id="sv-faq" className="text-3xl font-semibold text-gray-800">Questions</h2>
                <dl className="mt-8 divide-y divide-gray-200">
                    {faq.map((f) => (
                        <div key={f.q} className="py-5">
                            <dt className="font-semibold text-gray-800">{f.q}</dt>
                            <dd className="mt-2 text-sm leading-6 text-gray-600">{f.a}</dd>
                        </div>
                    ))}
                </dl>
                <div className="flex flex-wrap items-center gap-4 mt-10">
                    <a href={APP} className={primaryBtn}>Create your free vault</a>
                    <a href={`${APP}/security`} className="text-sm font-semibold text-[#B28228] hover:underline">How the encryption works</a>
                    <a href={`${APP}/privacy`} className="text-sm font-semibold text-[#B28228] hover:underline">Privacy policy</a>
                </div>
            </section>
        </div>
    );
}
