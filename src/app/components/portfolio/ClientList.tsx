"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import type { Lang, Service } from "@/lib/portfolio";

/** One client, already in the page's language (built by PortfolioIndex). */
export interface ClientRow {
    name: string;
    sector: string;
    location: string;
    summary: string;
    services: Service[];
    serviceNames: string;
    logo?: string;
    caseHref?: string;
    confidential?: boolean;
    url?: string;
}

const T = {
    en: { all: "All", filter: "Show work by service", read: "Read the case study", visit: "Visit website", newTab: "opens in a new tab", showing: (n: number) => `${n} clients` },
    pt: { all: "Todos", filter: "Mostrar trabalhos por serviço", read: "Ver o caso", visit: "Visitar website", newTab: "abre num novo separador", showing: (n: number) => `${n} clientes` },
};

export default function ClientList({ rows, services, lang }: {
    rows: ClientRow[];
    services: { key: Service; label: string }[];
    lang: Lang;
}) {
    const t = T[lang];
    const [active, setActive] = useState<Service | "all">("all");
    const shown = active === "all" ? rows : rows.filter((r) => r.services.includes(active));
    const link = "inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gray-900 underline decoration-[#B98B2F] decoration-2 underline-offset-4 hover:text-[#7A5A1D]";

    return (
        <div data-motion-off>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.filter}>
                {[{ key: "all" as const, label: t.all }, ...services].map((s) => (
                    <button
                        key={s.key}
                        type="button"
                        aria-pressed={active === s.key}
                        onClick={() => setActive(s.key)}
                        className={`min-h-11 rounded-full px-4 text-sm font-semibold transition-colors ${
                            active === s.key
                                ? "bg-[#1C1C1C] text-white"
                                : "bg-white text-gray-700 ring-1 ring-gray-300 hover:text-gray-900 hover:ring-gray-900"
                        }`}
                    >
                        {s.label}
                    </button>
                ))}
                <p className="ml-1 text-sm text-gray-600" role="status">{t.showing(shown.length)}</p>
            </div>

            <ul className="mt-8 border-t border-gray-300">
                {shown.map((r) => (
                    <li key={r.name} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-b border-gray-300 py-6 sm:gap-x-8 sm:gap-y-4 sm:py-7 sm:grid-cols-[8rem_minmax(0,1fr)] lg:grid-cols-[8rem_minmax(0,17rem)_minmax(0,1fr)_12rem] lg:items-center">
                        <div className="flex h-14 w-20 items-center justify-center rounded-lg bg-white p-2 sm:h-20 sm:w-32 sm:p-3 ring-1 ring-gray-200">
                            {r.logo ? (
                                <Image src={r.logo} alt="" width={160} height={100} className="max-h-full w-auto max-w-full object-contain" />
                            ) : r.confidential ? (
                                <Lock className="h-6 w-6 text-gray-500" aria-hidden="true" />
                            ) : (
                                <span className="text-center text-xs font-bold sm:text-sm leading-tight text-gray-800" aria-hidden="true">{r.name}</span>
                            )}
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">{r.name}</h3>
                            <p className="mt-1 text-sm text-gray-600">{r.sector}, {r.location}</p>
                        </div>
                        <div className="col-start-2 lg:col-start-auto">
                            <p className="max-w-[60ch] leading-relaxed text-gray-700">{r.summary}</p>
                            <p className="mt-1 text-sm text-gray-600">{r.serviceNames}</p>
                        </div>
                        <div className="col-start-2 lg:col-start-auto lg:justify-self-end">
                            {r.caseHref ? (
                                <Link href={r.caseHref} className={link}>
                                    {t.read}<span className="sr-only">: {r.name}</span>
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            ) : r.url ? (
                                <a href={r.url} target="_blank" rel="noopener noreferrer" className={link}>
                                    {t.visit}<span className="sr-only">: {r.name} ({t.newTab})</span>
                                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </a>
                            ) : null}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
