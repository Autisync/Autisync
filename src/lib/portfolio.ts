/**
 * The portfolio's content, English and Portuguese side by side. The portfolio
 * page and every case study page read from here.
 *
 * Only publish what is true and agreed with the client: no invented results,
 * quotes or numbers. When a client confirms a result, add it to the case's
 * `result` and the page shows it under its own heading.
 */
import { CASE_SLUGS, type CaseKey } from "./portfolio-slugs";

export type Lang = "en" | "pt";
type Text = Record<Lang, string>;
type TextList = Record<Lang, string[]>;

export type Service = "web" | "brand" | "it";

export interface Shot {
    src: string;
    width: number;
    height: number;
    alt: Text;
}

export interface CaseStudy {
    key: CaseKey;
    client: Text;
    /** One line: what we made, for whom. */
    headline: Text;
    sector: Text;
    location: Text;
    years: string;
    services: Service[];
    /** The live website, when there is one. */
    url?: string;
    /** Under a confidentiality agreement: no name, no logo, no pictures. */
    confidential?: boolean;
    need: Text;
    approach: { title: Text; text: Text }[];
    delivered: TextList;
    /** What the work lets the client do. Not a measured result. */
    value: Text;
    /** A result or quote the client has confirmed. Leave out until there is one. */
    result?: Text;
    shots: Shot[];
}

export interface Client {
    name: Text;
    sector: Text;
    location: Text;
    services: Service[];
    summary: Text;
    logo?: string;
    url?: string;
    /** Set when the client has a case study page. */
    caseKey?: CaseKey;
}

const same = (s: string): Text => ({ en: s, pt: s });

const ANGOLA = same("Angola");
const NAMIBIA: Text = { en: "Namibia", pt: "Namíbia" };
const INTERNATIONAL: Text = { en: "International", pt: "Internacional" };

export const SERVICE_LABELS: Record<Service, Text> = {
    web: { en: "Websites and apps", pt: "Websites e aplicações" },
    brand: { en: "Branding and print", pt: "Marca e impressos" },
    it: { en: "IT and security", pt: "TI e segurança" },
};

/** English paths; the pages turn them into Portuguese ones with localHref. */
export const SERVICE_PATHS: Record<Service, string> = {
    web: "/solutions/devServices",
    brand: "/solutions/graphicDesign",
    it: "/solutions/itConsultation",
};

export const CASES: CaseStudy[] = [
    {
        key: "girassol",
        client: same("Grupo Girassol"),
        headline: {
            en: "One identity for an Angolan group, from the building sign to the desk calendar",
            pt: "Uma só identidade para um grupo angolano, da fachada ao calendário de secretária",
        },
        sector: { en: "Construction and automotive services", pt: "Construção e serviços automóveis" },
        location: ANGOLA,
        years: "2024–2025",
        services: ["brand", "web"],
        // www.grupogirassol.co.ao was unreachable on 30 Dec 2026.
        url: "https://grupo-girassol.vercel.app/",
        need: {
            en: "A group is seen in many places: on its buildings, on its team's safety gear, on a client's desk and online. Grupo Girassol needed all of them to look like the same company, and a website that shows the quality and scale of its work.",
            pt: "Um grupo é visto em muitos sítios: nos edifícios, no equipamento de segurança da equipa, na secretária de um cliente e online. O Grupo Girassol precisava que tudo parecesse da mesma empresa, e de um website que mostrasse a qualidade e a dimensão do seu trabalho.",
        },
        approach: [
            {
                title: { en: "A mark that explains the name", pt: "Um símbolo que explica o nome" },
                text: {
                    en: "Girassol means sunflower. Rings of warm gold and green make the logo easy to recognise on a wall or on a pen drive.",
                    pt: "Os anéis em dourado quente e verde formam um girassol, fácil de reconhecer numa parede ou numa pen USB.",
                },
            },
            {
                title: { en: "Rules anyone can follow", pt: "Regras que qualquer pessoa consegue seguir" },
                text: {
                    en: "The guidelines set the colours, the clear space and what not to do, so printers and suppliers get it right without asking.",
                    pt: "O manual de normas define as cores, o espaço livre e o que não fazer, para que gráficas e fornecedores acertem sem ter de perguntar.",
                },
            },
            {
                title: { en: "A website for the whole group", pt: "Um website para todo o grupo" },
                text: {
                    en: "Projects, capabilities and team in one place, for clients who want to check the company before they call.",
                    pt: "Projetos, competências e equipa num só lugar, para clientes que querem conhecer a empresa antes de ligar.",
                },
            },
        ],
        delivered: {
            en: ["Logo system and brand guidelines", "Company website", "Desk and wall calendars", "Hard hat and safety vest graphics", "Roll-up banner and event folder", "Mugs, lanyards and USB drives"],
            pt: ["Sistema de logótipo e manual de normas", "Website institucional", "Calendários de secretária e de parede", "Grafismo para capacetes e coletes de segurança", "Roll-up e pasta para eventos", "Canecas, fitas porta-crachá e pens USB"],
        },
        value: {
            en: "Every item the group prints or puts up now starts from the same set of files and rules.",
            pt: "Tudo o que o grupo imprime ou afixa parte agora dos mesmos ficheiros e das mesmas regras.",
        },
        shots: [
            { src: "/portfolio/girassol-signage.webp", width: 1508, height: 1120, alt: { en: "Mockup of the Grupo Girassol sunflower logo as a sign on a dark building", pt: "Maquete do logótipo do Grupo Girassol como letreiro num edifício escuro" } },
            { src: "/portfolio/girassol-calendar.webp", width: 1120, height: 1120, alt: { en: "Mockup of the branded wall calendar", pt: "Maquete do calendário de parede da marca" } },
            { src: "/portfolio/girassol-logo.webp", width: 1308, height: 840, alt: { en: "Guidelines page with the colour and black logos and the clear space rule", pt: "Página do manual com os logótipos a cores e a preto e a regra de espaço livre" } },
        ],
    },
    {
        key: "florentek",
        client: same("Florentek Engineering"),
        headline: {
            en: "A brand and website that industrial buyers can trust",
            pt: "Uma marca e um website em que os compradores industriais podem confiar",
        },
        sector: { en: "Engineering and industrial", pt: "Engenharia e indústria" },
        location: ANGOLA,
        years: "2024",
        services: ["brand", "web"],
        url: "https://www.florentek.co.ao/",
        need: {
            en: "Florentek sells instrumentation, electrical systems, maintenance and specialised manpower to other companies. Those buyers look at a supplier's documents and website before they agree to a meeting, so both had to look as careful as the engineering.",
            pt: "A Florentek vende instrumentação, sistemas elétricos, manutenção e mão de obra especializada a outras empresas. Esses compradores veem os documentos e o website de um fornecedor antes de aceitarem uma reunião, por isso ambos tinham de mostrar o mesmo rigor da engenharia.",
        },
        approach: [
            {
                title: { en: "A simple, technical mark", pt: "Um símbolo simples e técnico" },
                text: {
                    en: "Three stacked bars form the letter F. The mark works in one colour, on light or dark, and at the size of an app icon.",
                    pt: "Três barras sobrepostas formam a letra F. O símbolo funciona a uma cor, em fundo claro ou escuro, e no tamanho de um ícone de aplicação.",
                },
            },
            {
                title: { en: "Documents ready for a tender", pt: "Documentos prontos para um concurso" },
                text: {
                    en: "Letterhead, folder, envelope and flyer share one layout, so a proposal arrives looking like one company sent it.",
                    pt: "Papel timbrado, pasta, envelope e flyer partilham a mesma composição, para que uma proposta chegue com uma imagem única.",
                },
            },
            {
                title: { en: "Services in plain order", pt: "Serviços bem organizados" },
                text: {
                    en: "The website sets out each service line clearly, so a buyer can find the one they need.",
                    pt: "O website apresenta cada área de serviço com clareza, para que o comprador encontre a que procura.",
                },
            },
        ],
        delivered: {
            en: ["Logo system for light, dark and small sizes", "Brand guidelines", "Company website", "Business card and A4 letterhead", "Folder, envelope and DL flyer", "Social media kit"],
            pt: ["Sistema de logótipo para fundos claros, escuros e tamanhos pequenos", "Manual de normas", "Website institucional", "Cartão de visita e papel timbrado A4", "Pasta, envelope e flyer DL", "Kit para redes sociais"],
        },
        value: {
            en: "A buyer now meets the same Florentek in the proposal, on the business card and on the website.",
            pt: "O comprador encontra agora a mesma Florentek na proposta, no cartão de visita e no website.",
        },
        shots: [
            { src: "/portfolio/florentek-stationery.webp", width: 1600, height: 897, alt: { en: "Mockup of Florentek's green folder, flyer, envelope, letterhead and business cards", pt: "Maquete da pasta, flyer, envelope, papel timbrado e cartões de visita da Florentek, em verde" } },
            { src: "/portfolio/florentek-logo.webp", width: 930, height: 710, alt: { en: "The Florentek F mark in four colour versions", pt: "O símbolo F da Florentek em quatro versões de cor" } },
            { src: "/portfolio/florentek-landscape.webp", width: 1600, height: 900, alt: { en: "The white Florentek logo over wind turbines at sunset", pt: "O logótipo branco da Florentek sobre turbinas eólicas ao pôr do sol" } },
        ],
    },
    {
        key: "mavunzuka",
        client: same("Mavunzuka & Filhos"),
        headline: {
            en: "A road safety company that looks ready for public contracts",
            pt: "Uma empresa de segurança rodoviária com imagem à altura do setor público",
        },
        sector: { en: "Road safety and vehicle identification", pt: "Segurança rodoviária e identificação de viaturas" },
        location: ANGOLA,
        years: "2024–2025",
        services: ["brand", "web"],
        url: "https://www.mavunzuka.co.ao/",
        need: {
            en: "Mavunzuka & Filhos supplies licence plates and safety films and works with the public sector. Its partners need to see an established, reliable company, whether they meet it on paper, on the road or online.",
            pt: "A Mavunzuka & Filhos fornece matrículas e películas de segurança e trabalha com o setor público. Os seus parceiros precisam de ver uma empresa sólida e fiável, seja no papel, na estrada ou online.",
        },
        approach: [
            {
                title: { en: "A badge with authority", pt: "Um emblema com autoridade" },
                text: {
                    en: "A solid hexagon holds an M shaped like a peak. In dark navy it reads clearly on a plate, a vehicle or a letter.",
                    pt: "Um hexágono sólido contém um M em forma de pico. Em azul-marinho escuro, lê-se bem numa matrícula, numa viatura ou numa carta.",
                },
            },
            {
                title: { en: "Vehicles that carry the message", pt: "Viaturas que passam a mensagem" },
                text: {
                    en: "The wrap design brands the fleet and lists the services on the rear side panel, where other drivers read them.",
                    pt: "A decoração identifica a frota e mostra os serviços no painel lateral traseiro, onde os outros condutores os leem.",
                },
            },
            {
                title: { en: "Partnerships up front", pt: "Parcerias em destaque" },
                text: {
                    en: "The website presents products and public sector partnerships together, with multilingual support.",
                    pt: "O website apresenta em conjunto os produtos e as parcerias com o setor público, com suporte multilingue.",
                },
            },
        ],
        delivered: {
            en: ["Logo system and style guide", "Company website", "Vehicle wrap design", "Business card and letterhead", "File holder and envelope", "Exhibition display and merchandise"],
            pt: ["Sistema de logótipo e guia de estilo", "Website institucional", "Design de decoração de viaturas", "Cartão de visita e papel timbrado", "Pasta de documentos e envelope", "Materiais para exposições e merchandising"],
        },
        value: {
            en: "Letters, vehicles and website now carry one mark, so the company is recognised wherever a partner meets it.",
            pt: "Cartas, viaturas e website têm agora o mesmo símbolo, e a empresa é reconhecida onde quer que um parceiro a encontre.",
        },
        shots: [
            { src: "/portfolio/mavunzuka-stationery.webp", width: 1464, height: 900, alt: { en: "Mockup of Mavunzuka's navy and white folder, letterhead, envelope and business cards", pt: "Maquete da pasta, papel timbrado, envelope e cartões da Mavunzuka em azul-marinho e branco" } },
            { src: "/portfolio/mavunzuka-logo.webp", width: 1169, height: 780, alt: { en: "The hexagonal Mavunzuka logo with its construction lines and three versions", pt: "O logótipo hexagonal da Mavunzuka com as linhas de construção e três versões" } },
        ],
    },
    {
        key: "blueHorizon",
        client: same("Blue Horizon"),
        headline: {
            en: "One company in two languages, from the office to the work site",
            pt: "Uma empresa em duas línguas, do escritório ao local de trabalho",
        },
        sector: { en: "Industrial cleaning, oil and gas services", pt: "Limpezas industriais, serviços de petróleo e gás" },
        location: { en: "Angola and UK", pt: "Angola e Reino Unido" },
        years: "2023–2024",
        services: ["brand", "web"],
        url: "https://blueh.vercel.app/",
        need: {
            en: "Blue Horizon provides industrial cleaning and oil and gas services between Angola and the UK, where safety comes first. It needed to present itself equally well in Portuguese and English, on paper, on protective gear and online.",
            pt: "A Blue Horizon presta serviços de limpeza industrial e de petróleo e gás entre Angola e o Reino Unido, onde a segurança está em primeiro lugar. Precisava de se apresentar igualmente bem em português e em inglês, no papel, no equipamento de proteção e online.",
        },
        approach: [
            {
                title: { en: "Depth in the logo", pt: "Profundidade no logótipo" },
                text: {
                    en: "Four arcs step from dark navy to light blue, a simple shape that holds up on a flag or a hard hat.",
                    pt: "Quatro arcos vão do azul-marinho ao azul-claro, uma forma simples que resulta numa bandeira ou num capacete.",
                },
            },
            {
                title: { en: "Portuguese first, English beside it", pt: "Português primeiro, inglês ao lado" },
                text: {
                    en: "Cards, stationery and website all work in both languages, with Portuguese as the main one.",
                    pt: "Cartões, papelaria e website funcionam nas duas línguas, com o português como principal.",
                },
            },
            {
                title: { en: "Made for the work site", pt: "Feito para o local de trabalho" },
                text: {
                    en: "Hard hats, high-visibility vests and name plaques follow the same rules as the office stationery.",
                    pt: "Capacetes, coletes refletores e placas de identificação seguem as mesmas regras da papelaria do escritório.",
                },
            },
        ],
        delivered: {
            en: ["Logo and brand guidelines", "Website in Portuguese and English", "Bilingual business cards", "Letterhead and folder", "Hard hat and safety vest graphics", "Exhibition stand and banners"],
            pt: ["Logótipo e manual de normas", "Website em português e inglês", "Cartões de visita bilingues", "Papel timbrado e pasta", "Grafismo para capacetes e coletes de segurança", "Stand de exposição e banners"],
        },
        value: {
            en: "Clients in Angola and in the UK meet the same company, each in their own language.",
            pt: "Clientes em Angola e no Reino Unido encontram a mesma empresa, cada um na sua língua.",
        },
        shots: [
            { src: "/portfolio/blue-horizon-stationery.webp", width: 1600, height: 1200, alt: { en: "Mockup of Blue Horizon's blue folder, letterhead, envelope and business cards", pt: "Maquete da pasta, papel timbrado, envelope e cartões da Blue Horizon em azul" } },
            { src: "/portfolio/blue-horizon-hard-hat.webp", width: 1600, height: 1044, alt: { en: "Mockup of a white and yellow hard hat with the Blue Horizon mark", pt: "Maquete de um capacete branco e amarelo com o símbolo da Blue Horizon" } },
            { src: "/portfolio/blue-horizon-flag.webp", width: 1600, height: 1044, alt: { en: "Mockup of a white flag with the Blue Horizon logo", pt: "Maquete de uma bandeira branca com o logótipo da Blue Horizon" } },
        ],
    },
    {
        key: "healthcare",
        client: { en: "Healthcare provider", pt: "Prestador de cuidados de saúde" },
        headline: {
            en: "Day-to-day IT support that keeps a clinic's systems running",
            pt: "Suporte de TI diário que mantém os sistemas de uma clínica a funcionar",
        },
        sector: { en: "Healthcare", pt: "Saúde" },
        location: ANGOLA,
        years: "2024",
        services: ["it"],
        confidential: true,
        need: {
            en: "When a clinic's systems stop, patients wait. This provider needed someone to look after its computers, software and network every day, and to advise on keeping clinical data protected.",
            pt: "Quando os sistemas de uma clínica param, os pacientes esperam. Este prestador precisava de alguém que cuidasse todos os dias dos computadores, do software e da rede, e que aconselhasse sobre a proteção dos dados clínicos.",
        },
        approach: [
            {
                title: { en: "Maintenance before faults", pt: "Manutenção antes das avarias" },
                text: {
                    en: "A planned schedule covers routine checks, with reactive support when something does go wrong.",
                    pt: "Um plano define as verificações de rotina, com apoio imediato quando algo corre mal.",
                },
            },
            {
                title: { en: "One clear way to report a problem", pt: "Uma forma clara de comunicar problemas" },
                text: {
                    en: "Staff know how to raise an issue and get it resolved without holding up patient care.",
                    pt: "Os colaboradores sabem como comunicar um problema e vê-lo resolvido sem atrasar o atendimento aos pacientes.",
                },
            },
            {
                title: { en: "Advice on protecting data", pt: "Aconselhamento na proteção de dados" },
                text: {
                    en: "We reviewed the network and recommended who should have access to what, and how to keep clinical systems apart from office traffic.",
                    pt: "Analisámos a rede e recomendámos quem deve ter acesso a quê, e como separar os sistemas clínicos do tráfego do escritório.",
                },
            },
        ],
        delivered: {
            en: ["Ongoing IT services contract", "System maintenance schedule", "Network security review", "Network protection plan", "Staff onboarding and guides"],
            pt: ["Contrato contínuo de serviços de TI", "Plano de manutenção de sistemas", "Análise da segurança de rede", "Plano de proteção da rede", "Integração e guias para colaboradores"],
        },
        value: {
            en: "The clinic has one team responsible for its IT, so its own staff can stay with patients.",
            pt: "A clínica tem uma só equipa responsável pela sua TI, e os seus colaboradores podem dedicar-se aos pacientes.",
        },
        shots: [],
    },
    {
        key: "surveillance",
        client: { en: "Construction group", pt: "Grupo de construção" },
        headline: {
            en: "Cameras that let managers check an active site from anywhere",
            pt: "Câmaras que permitem à direção ver a obra a partir de qualquer lugar",
        },
        sector: { en: "Construction and infrastructure", pt: "Construção e infraestruturas" },
        location: ANGOLA,
        years: "2024",
        services: ["it"],
        confidential: true,
        need: {
            en: "An active site has people, vehicles and equipment to protect at all hours. This group needed to see what was happening there, day and night, without having someone on site to look.",
            pt: "Num local com operações ativas há pessoas, viaturas e equipamento para proteger a toda a hora. Este grupo precisava de ver o que lá se passava, de dia e de noite, sem ter de enviar alguém.",
        },
        approach: [
            {
                title: { en: "Survey first", pt: "Primeiro, o levantamento" },
                text: {
                    en: "We walked the site and planned each camera position before supplying any equipment.",
                    pt: "Fizemos o levantamento do local e planeámos a posição de cada câmara antes de fornecer qualquer equipamento.",
                },
            },
            {
                title: { en: "Built for site conditions", pt: "Preparado para as condições do local" },
                text: {
                    en: "Commercial-grade cameras and structured cabling, chosen for indoor and outdoor use and with room to expand.",
                    pt: "Câmaras de nível profissional e cablagem estruturada, escolhidas para interior e exterior e com margem para crescer.",
                },
            },
            {
                title: { en: "Handed over, not just installed", pt: "Entregue, não apenas instalado" },
                text: {
                    en: "We set up recording, remote viewing and user accounts, then trained the people who use them.",
                    pt: "Configurámos a gravação, a visualização remota e as contas de utilizador, e demos formação a quem as usa.",
                },
            },
        ],
        delivered: {
            en: ["Site survey and coverage plan", "Camera supply and installation", "Recording and remote viewing", "Structured cabling", "Handover and staff training"],
            pt: ["Levantamento do local e plano de cobertura", "Fornecimento e instalação de câmaras", "Gravação e visualização remota", "Cablagem estruturada", "Entrega e formação dos colaboradores"],
        },
        value: {
            en: "Managers can see the site live, at any hour, from their own device.",
            pt: "A direção pode ver o local em direto, a qualquer hora, a partir do seu próprio dispositivo.",
        },
        shots: [],
    },
];

const CONFIDENTIAL: Text = { en: "confidential client", pt: "cliente confidencial" };
/** "Healthcare provider (confidential client)", or just the client's name. */
export const caseClient = (c: CaseStudy, lang: Lang) =>
    c.confidential ? `${c.client[lang]} (${CONFIDENTIAL[lang]})` : c.client[lang];

const CASE_LOGOS: Partial<Record<CaseKey, string>> = {
    girassol: "/portfolio/logos/girassol.webp",
    florentek: "/portfolio/logos/florentek.webp",
    mavunzuka: "/portfolio/logos/mavunzuka.webp",
    blueHorizon: "/portfolio/logos/blue-horizon.webp",
};

const OTHER_CLIENTS: Client[] = [
    {
        name: same("Salustra Group"),
        sector: { en: "Oil and gas, asset management", pt: "Petróleo e gás, gestão de ativos" },
        location: ANGOLA,
        services: ["web"],
        logo: "/portfolio/logos/globus.webp",
        url: "https://www.globus.co.ao/",
        summary: {
            en: "A group website that sends each visitor to the right one of three businesses: asset management, facilities, or oil and gas.",
            pt: "Um website de grupo que leva cada visitante à área certa entre três: gestão de ativos, gestão de instalações ou petróleo e gás.",
        },
    },
    {
        name: same("Segucyber"),
        sector: { en: "Cybersecurity", pt: "Cibersegurança" },
        location: ANGOLA,
        services: ["web"],
        logo: "/portfolio/logos/segucyber.webp",
        // www.segucyber.ao was unreachable on 30 Dec 2026.
        url: "https://segu-cyber.vercel.app/",
        summary: {
            en: "A website that explains security services clearly to larger companies and shows the technical knowledge behind them.",
            pt: "Um website que explica com clareza os serviços de segurança a grandes empresas e mostra o conhecimento técnico por trás deles.",
        },
    },
    {
        name: same("Evolution Technologies"),
        sector: { en: "Telecommunications", pt: "Telecomunicações" },
        location: ANGOLA,
        services: ["web"],
        logo: "/portfolio/logos/evolution.webp",
        url: "https://www.evolutiontec.co.ao/",
        summary: {
            en: "Network infrastructure, antenna systems and consulting, set out so that a client can see what the company does.",
            pt: "Infraestrutura de rede, sistemas de antenas e consultoria, apresentados para que o cliente perceba o que a empresa faz.",
        },
    },
    {
        name: same("Shivali Investments"),
        sector: { en: "Investment and consulting", pt: "Investimento e consultoria" },
        location: NAMIBIA,
        services: ["web"],
        logo: "/portfolio/logos/shivali.webp",
        url: "https://www.shivaliinvestments.com/",
        summary: {
            en: "Services, clients and partners in one place, to build confidence before the first conversation.",
            pt: "Serviços, clientes e parceiros num só lugar, para criar confiança antes da primeira conversa.",
        },
    },
    {
        name: same("Ninth Vision"),
        sector: { en: "Corporate", pt: "Corporativo" },
        location: INTERNATIONAL,
        services: ["web"],
        logo: "/portfolio/logos/ninth-vision.webp",
        // www.9thvision.com was unreachable on 30 Dec 2026.
        url: "https://9th-vision.vercel.app/",
        summary: {
            en: "A corporate website with bold type and a clean structure, for a company that wants to be seen as forward-looking.",
            pt: "Um website corporativo com tipografia marcante e uma estrutura limpa, para uma empresa que quer ser vista como inovadora.",
        },
    },
    {
        name: same("Your Pharmacy"),
        sector: { en: "Pharmacy", pt: "Farmácia" },
        location: NAMIBIA,
        services: ["web"],
        logo: "/portfolio/logos/your-pharmacy.webp",
        url: "https://your-pharm.vercel.app/",
        summary: {
            en: "A web app where customers browse, order and manage what they need from the pharmacy online.",
            pt: "Uma aplicação web onde os clientes consultam, encomendam e gerem online o que precisam da farmácia.",
        },
    },
    {
        name: same("Tchary Glamour"),
        sector: { en: "Beauty", pt: "Beleza" },
        location: ANGOLA,
        services: ["web", "brand"],
        logo: "/portfolio/logos/tchary-glamour.webp",
        url: "https://tcharyglamour.netlify.app/",
        summary: {
            en: "A bilingual page for a Luanda beauty studio: makeup, wigs and braids, with past work and an easy way to get in touch.",
            pt: "Uma página bilingue para um estúdio de beleza em Luanda: maquilhagem, perucas e tranças, com trabalhos feitos e um contacto fácil.",
        },
    },
    {
        name: same("BoG Pro Max"),
        sector: { en: "Sports and gaming", pt: "Desporto e jogos" },
        location: NAMIBIA,
        services: ["web"],
        url: "https://bogpromax.netlify.app/",
        summary: {
            en: "Registration, weekly codes and payment instructions for a fantasy football league, with requests handled on WhatsApp.",
            pt: "Inscrições, códigos semanais e instruções de pagamento para uma liga de fantasy football, com pedidos tratados por WhatsApp.",
        },
    },
    {
        name: same("Dreamboat Trading"),
        sector: { en: "Trading", pt: "Comércio" },
        location: ANGOLA,
        services: ["brand"],
        logo: "/portfolio/logos/dreamboat.webp",
        summary: {
            en: "Letterhead, envelope and staff ID card, so the company looks the same by post and in person.",
            pt: "Papel timbrado, envelope e cartão de colaborador, para que a empresa tenha a mesma imagem por correio e em pessoa.",
        },
    },
    {
        name: same("Cave Properties Group"),
        sector: { en: "Property investment", pt: "Investimento imobiliário" },
        location: NAMIBIA,
        services: ["brand"],
        logo: "/portfolio/logos/cave.webp",
        summary: {
            en: "A logo of three joined rooflines, supplied in light and dark versions for any sign, document or screen.",
            pt: "Um logótipo com três telhados unidos, entregue em versões clara e escura para qualquer letreiro, documento ou ecrã.",
        },
    },
    {
        name: same("Passa Studio"),
        sector: { en: "Creative studio", pt: "Estúdio criativo" },
        location: ANGOLA,
        services: ["it"],
        logo: "/portfolio/logos/passa.webp",
        summary: {
            en: "Workstations built and colour-calibrated for design work, with regular maintenance visits to keep client deadlines safe.",
            pt: "Estações de trabalho montadas e calibradas para design, com visitas de manutenção regulares para proteger os prazos dos clientes.",
        },
    },
];

/** Every client once: the case studies first, then the rest. */
export const CLIENTS: Client[] = [
    ...CASES.map((c): Client => ({
        name: { en: caseClient(c, "en"), pt: caseClient(c, "pt") },
        sector: c.sector,
        location: c.location,
        services: c.services,
        summary: c.headline,
        logo: CASE_LOGOS[c.key],
        caseKey: c.key,
    })),
    ...OTHER_CLIENTS,
];

export const caseHref = (key: CaseKey, lang: Lang) =>
    `${lang === "pt" ? "/pt" : ""}/portfolio/${CASE_SLUGS[key][lang]}`;

export const findCase = (lang: Lang, slug: string) => CASES.find((c) => CASE_SLUGS[c.key][lang] === slug);
