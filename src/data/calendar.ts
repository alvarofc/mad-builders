// External and calendar-only events shown in the /madrid calendar. Our own
// events normally come from `events.ts`, the single source of truth for entries
// that should appear both here and on the home page. `madrid.astro` merges both
// lists and resolves the covers for entries from `events.ts`. So:
//
//   • mad.builders event for home + calendar: edit `events.ts` only.
//   • External or calendar-only event: add a block below.
//   • Calendar-only mad.builders event: set `madbuilders: true` below.
//
// The week view always starts on Monday of the current week (computed in the
// browser), so you never need to move the window forward; you only add or remove
// events. The merge + sort happens in `madrid.astro`.
//
// ── Adding an event from just a link (Luma / Meetup / Culpass / …) ────────────
// Read the event page and fill the entry by inference. Don't ask for each field.
//   1. Add mad.builders events to `events.ts` unless they must stay off the home
//      page. Calendar-only events go below, with `madbuilders: true` when ours.
//   2. Pull date, start/end time (convert to Madrid local), and location.
//   3. Save the cover image to public/events/<slug>.jpg and reference it as
//      '/events/<slug>.jpg'. For Luma, use the original cover asset under
//      `/uploads/`, never the generated `/event-social/` Open Graph image.
//      Inspect the saved image before continuing. Strip personal invite tokens
//      from `url` (e.g. Luma's '?tk=...').
//   4. `description`: write a 1–2 sentence summary of the event in its OWN
//      language (es/en) — don't paste the full blurb. No em-dashes (house style).
//   5. `private: true` only if the event is explicitly private, invite-only or
//      restricted to a closed group. Approval, a waitlist or a full event do
//      not make it private. When genuinely unsure, leave it off.
// The same inference applies to our events in `events.ts` (summary + private).
//
// Field notes:
//   • `date`        local Madrid date, 'YYYY-MM-DD'.
//   • `time`/`endTime`  24h 'HH:MM', Madrid local. Omit `time` for an all-day entry.
//   • `url`         makes the entry clickable (opens the detail modal → "View event").
//   • `image`       cover shown in the modal + week card. For external events use a
//                   path under /public (e.g. '/events/foo.jpg') or an absolute URL.
//   • `description` short summary shown in the modal.
//   • `madbuilders` filled green treatment. Set it here only for calendar-only
//                   mad.builders events. Events from `events.ts` get it automatically.
//   • `private`     private or invite-only event, shown with a "private" marker.
export interface CalendarEvent {
  title: string;
  date: string; // 'YYYY-MM-DD' (local Madrid date)
  time?: string; // 'HH:MM' 24h, optional
  endTime?: string; // 'HH:MM' 24h, optional
  location?: string;
  url?: string; // luma or other link; makes the entry clickable
  image?: string; // optional cover image (path in /public or absolute URL)
  description?: string; // short summary shown in the event modal
  madbuilders?: boolean; // one of our events — gets the filled green treatment
  private?: boolean; // invite-only event — shown with a "private" marker
}

export const calendarEvents: CalendarEvent[] = [
  {
    title: 'AI Monkeys Sessions #1',
    date: '2026-06-17',
    time: '18:00',
    endTime: '20:30',
    location: 'eito, Chamberí',
    url: 'https://luma.com/oznc3upm',
    image: '/events/ai-monkeys-sessions-1.jpg',
    description:
      'Melina y Deyan, del equipo de Engineering de The Agile Monkeys (AI studio y partner de Anthropic), cuentan lo que aprendieron al certificarse en la Claude Certified Architect Foundations: buenas prácticas para construir aplicaciones con agentes, Claude Code y MCPs, prompt engineering y gestión de contexto.',
  },
  {
    title: 'The PM to Founder Journey',
    date: '2026-06-17',
    time: '19:00',
    endTime: '21:00',
    location: 'Celonis Office, Tetuán',
    url: 'https://www.meetup.com/producttank-madrid/events/315027257/',
    image: '/events/pm-to-founder-journey.jpg',
    description:
      'A ProductTank Madrid session on the real move from product manager to founder. Patrick and Ernesto share why they left, which product skills carried over and which did not, and the trade-offs and lessons they hit along the way.',
  },
  {
    title: 'AI-in-the-Middle MLOps',
    date: '2026-06-18',
    time: '18:30',
    endTime: '20:00',
    location: 'International Lab, Bailén',
    url: 'https://www.meetup.com/ml-with-flow/events/314557094/',
    image: '/events/ai-in-the-middle-mlops.jpg',
    description:
      'An ML with Flow meetup on building reliable ML and GenAI systems. Carlos Rosado (dLocal) walks through their MLOps architecture, using an AI assistant to move models from SageMaker to Databricks, and embedding intelligence across the model lifecycle, from experimentation to monitoring and governance.',
  },
  {
    title: 'Construyendo sin filtros #14',
    date: '2026-06-24',
    time: '18:30',
    endTime: '21:00',
    location: 'Aticco Castellana, Chamartín',
    url: 'https://app.culpass.com/es/event/construyendo-sin-filtros-14-las-verdades-incomodas-de-emprender_24-06-2026',
    image: '/events/construyendo-sin-filtros-14.jpg',
    description:
      'Charla de Startup Grind Madrid sobre las verdades incómodas de emprender. Javier Jiménez Rueda (Dreamshot) y Cristina e Inés Queipo de Llano (THE Q CLUB) hablan sin filtros de decisiones difíciles, sacrificios, gestión de la presión y lo que cambiarían si empezaran hoy.',
  },
  {
    title: '#Codemeet Madrid: Agentic Thinking for Humans',
    date: '2026-06-25',
    time: '18:30',
    endTime: '21:30',
    location: 'Celonis Office, Tetuán',
    url: 'https://www.meetup.com/codemotion-espana/events/315115918',
    image: '/events/codemeet-agentic-thinking.webp',
    description:
      'A Codemotion meetup with Ángel Mora (Data & AI Architect) on the human skills that stay valuable in an agentic world: systems thinking, adaptability, critical analysis, communication and continuous learning. The question is no longer how to build better agents, but how to stay essential alongside them.',
  },
  {
    title: 'El Latido de tu Startup — book launch',
    date: '2026-06-25',
    time: '19:00',
    endTime: '21:00',
    location: 'Pérez-Llorca, Castellana',
    url: 'https://luma.com/gfm4t9mq',
    image: '/events/el-latido-de-tu-startup.jpg',
    private: true,
    description:
      'Presentación del libro con Miguel Arias y Javier de la Torre, moderada por Sofía Benjumea: lecciones reales de construir y escalar startups, más allá de los casos teóricos. Evento solo por invitación, seguido de un vino español.',
  },
  {
    title: 'REFUGIO Madrid 2026',
    date: '2026-06-27',
    location: 'Mad Tech Campus, Matadero',
    url: 'https://refugiomadrid.com/',
    image: '/events/refugio.jpg',
    description:
      'Encuentro de un día en Mad Tech Campus para juntar al talento técnico de España: charlas de investigadores y devs por la mañana, un hackathon de cinco horas con herramientas de IA y, por la tarde, conversación con founders e inversores. Sin sponsors pasivos.',
  },
  {
    title: 'OpenAI Ads Tech Breakfast',
    date: '2026-07-01',
    time: '09:30',
    endTime: '11:30',
    location: 'Adsmurai, Chamberí',
    url: 'https://luma.com/m8rsb1ow',
    image: '/events/openai-ads-tech-breakfast.jpg',
    description:
      'Desayuno ejecutivo de Adsmurai sobre cómo preparar tu marca para la publicidad conversacional: las nuevas capacidades de OpenAI Ads dentro de ChatGPT, aprendizajes de campañas reales y una estrategia de activación, medición y visibilidad en IA generativa, con un ingeniero senior de OpenAI.',
  },
  {
    title: 'Club Tech × Finanzas para founders: automatiza tus finanzas con Claude',
    date: '2026-07-02',
    time: '12:30',
    endTime: '13:30',
    location: 'Mad Tech Campus, Matadero',
    url: 'https://luma.com/hy850f1f',
    image: '/events/club-tech-finanzas-founders.jpg',
    description:
      'Taller de Tetuan Valley y Mad Tech Campus sobre cómo automatizar las finanzas de tu startup sin vivir en hojas de cálculo. Iñigo enseña en directo cómo Mad Tech lo hace con Claude, de los tickets al reporting, y APTKI resuelve las dudas financieras de los asistentes.',
  },
  {
    title: 'Madrid Fintech Community | August Meetup',
    date: '2026-08-27',
    time: '18:30',
    endTime: '22:00',
    location: 'Hotel Urban, Centro',
    url: 'https://luma.com/o08wbp3i',
    image: '/events/madrid-fintech-community-august-meetup.jpg',
    description:
      'An informal rooftop meetup for fintech founders, banking leaders, operators, investors and ecosystem builders from across Spain and Europe. No panels or pitches, just drinks and conversation at Hotel Urban.',
  },
  {
    title: 'Out in Tech after work',
    date: '2026-08-27',
    time: '20:00',
    endTime: '22:00',
    location: 'Doce Botellas, Chueca',
    url: 'https://www.meetup.com/es-es/out-in-tech-madrid/events/311781958/',
    image: '/events/out-in-tech-monthly-mixer.jpg',
    description:
      'Copas de final de mes para que la comunidad LGBTQ+ de tecnología en Madrid se conozca y conecte. El encuentro es en Doce Botellas, en Chueca.',
  },
  {
    title:
      'Beyond The Prompt | Maex Arment (Causa Prima) & Carlos Riquelme (Microsoft AI) & Alejandro Vidal (Mindmakers)',
    date: '2026-09-01',
    time: '18:30',
    endTime: '21:30',
    location: 'Mad Tech Campus, Matadero',
    url: 'https://luma.com/e1vxqvq8',
    image: '/events/beyond-the-prompt.png',
    description:
      "Kfund's Beyond the Prompt returns with Maex Arment (Causa Prima), Carlos Riquelme (Microsoft AI) and Alejandro Vidal (Mindmakers). Three technical talks on agent networks for finance, modern AI and the work around the prompt, followed by pizza and drinks.",
  },
  {
    title: 'Vibe Coding & Friends',
    date: '2026-09-02',
    time: '19:00',
    endTime: '21:30',
    location: 'Hotel ICON Wipton, Salamanca',
    url: 'https://www.meetup.com/es-es/the-vcc/events/pdggztyjcmbdb/',
    image: '/events/vibe-coding-friends.jpg',
    description:
      'A casual meetup for founders and builders working with AI. Bring a project or idea to share, get feedback and meet other people building in Madrid.',
  },
  {
    title: 'Madrid AI Builders: Friday Networking',
    date: '2026-09-04',
    time: '17:00',
    endTime: '19:00',
    location: 'Generator Madrid, Centro',
    url: 'https://luma.com/dw1br936',
    image: '/events/madrid-ai-builders.jpg',
    description:
      'A Friday meetup for people building with AI in Madrid. Founders, developers and creators can swap ideas and talk about projects, agents, automation and new tools.',
  },
  {
    title: 'Ahead x Magnific',
    date: '2026-09-09',
    time: '18:30',
    endTime: '21:30',
    location: 'Central de Diseño, Matadero',
    url: 'https://luma.com/qkelc5sg',
    image: '/events/ahead-magnific.png',
    description:
      'Melissa Diago, Antonio Lasaga y Alejandro Gómez cuentan cómo Magnific integra la IA en el trabajo creativo, ejecutó su cambio de marca y está cambiando la forma de trabajar de la empresa. Después habrá cóctel y networking en la Central de Diseño.',
  },
  {
    title: 'Port of Call: Madrid Shipaton - High Score Night',
    date: '2026-09-10',
    time: '19:00',
    endTime: '22:00',
    location: 'Rockade Malasaña, Centro',
    url: 'https://luma.com/h4c3y7ed',
    image: '/events/port-of-call-madrid-shipaton.png',
    description:
      'An evening with creabuilders and RevenueCat for people building apps during Shipaton. Bring your work in progress for demos and an open mic, with arcade games, drinks and RevenueCat co-founder Miguel Carranza.',
  },
  {
    title: 'Port of Call: Madrid Shipaton - Engine Room',
    date: '2026-09-11',
    time: '17:00',
    endTime: '20:00',
    location: 'Pacífico, Madrid',
    url: 'https://luma.com/h4c3y7ed',
    image: '/events/port-of-call-madrid-shipaton.png',
    description:
      'The second Shipaton session starts with a guided visit to the engines that once powered the Madrid metro. Afterwards, the group moves to a nearby workspace to build together; bring a charged laptop.',
  },
  {
    title: 'FinTech Madrid - The New EU Crypto Rulebook',
    date: '2026-09-11',
    time: '18:30',
    endTime: '21:30',
    location: 'Casa Luna, Malasaña',
    url: 'https://luma.com/tkuta85q',
    image: '/events/fintech-madrid-eu-crypto-rulebook.png',
    description:
      'Ilona Limonta-Volkova and Miguel Sánchez Monjo discuss what MiCA means in practice for crypto companies in Europe, from authorisation to enforcement and investment. The conversation is in English, with audience questions, wine and cheese, and drinks afterwards.',
  },
  {
    title: 'DevMad! Talks - September 2026',
    date: '2026-09-14',
    time: '18:30',
    endTime: '21:00',
    location: 'Puerta Innovación, Toledo 110, La Latina',
    url: 'https://www.meetup.com/devmad/events/316450466/',
    image: '/events/devmad-september-2026.jpg',
    description:
      'Rocío Tomé introduces game development, from choosing an engine to the roles involved in making a game. Arturo Serrano Martínez covers VR locomotion and interaction, including accessibility, followed by food, drinks and networking. Both talks are in English.',
  },
  {
    title: 'Activos digitales 2026: innovación virtual, impacto real',
    date: '2026-09-15',
    time: '09:00',
    endTime: '14:15',
    location: 'Espacio KOI, Juan Hurtado de Mendoza 4 / online',
    url: 'https://activosdigitales2026.tufabricadeventos.com/',
    image: '/events/activos-digitales-2026.jpg',
    description:
      'Novena edición del encuentro de El Confidencial sobre activos digitales, con sesiones sobre el euro digital, tokenización y el papel de la IA en las finanzas. La recepción empieza a las 08:45; el aforo presencial está completo, pero la inscripción online sigue abierta.',
  },
  {
    title: 'Astra Commons: Madrid',
    date: '2026-09-16',
    time: '18:00',
    endTime: '21:00',
    location: 'Madrid',
    url: 'https://luma.com/to9pt7z7',
    image: '/events/astra-commons-madrid.png',
    description:
      'Encuentro informal para tomar un café con la comunidad de builders y conversar sobre el lanzamiento de GPT-6 Astra. Los asistentes registrados recibirán 100 dólares en créditos de Codex y 50 dólares en créditos de API; la dirección se comparte tras el registro.',
  },
  {
    title: 'Claude Community Madrid Launch Meetup',
    date: '2026-09-16',
    time: '18:30',
    endTime: '22:00',
    location: 'ISDI, Viriato 20, Chamberí',
    url: 'https://luma.com/claudemadrid-sept16',
    image: '/events/claude-community-madrid-launch.png',
    description:
      'Primer encuentro oficial de Claude Community Madrid para conocer a sus embajadores, las áreas en las que trabajan y los próximos eventos de la comunidad. Tras la presentación habrá preguntas y tiempo para conversar con los asistentes y los organizadores.',
  },
  {
    title: '#CodeMeet: ¿Quién controla a los agentes?',
    date: '2026-09-17',
    time: '18:30',
    endTime: '21:30',
    location: 'Celonis Office, Tetuán',
    url: 'https://www.meetup.com/es-es/codemotion-espana/events/316210308/',
    image: '/events/codemeet-control-agents.jpg',
    description:
      'Tres charlas técnicas sobre sistemas agénticos: ahorro de tokens, construcción de MCPs y seguridad. La sesión termina con preguntas y cervezas en la oficina de Celonis.',
  },
  {
    title: "How to stop your AI agent from amplifying your team's tech debt",
    date: '2026-09-17',
    time: '19:00',
    endTime: '20:30',
    location: 'Puerta Innovación, Toledo 110, La Latina',
    url: 'https://luma.com/mq1ffwe1',
    image: '/events/ai-agent-tech-debt.jpg',
    description:
      'Kevin Martínez comparte el flujo de trabajo que aplica en proyectos frontend para integrar agentes de IA sin acumular deuda técnica, con pruebas en el navegador y reglas para controlar al agente. La charla será en español, o en inglés si algún asistente lo necesita, con recepción a las 18:50 y networking al terminar.',
  },
  {
    title: 'HackSpain 2026',
    date: '2026-09-18',
    location: 'UPM ETSIT, Madrid',
    url: 'https://hackspain.com/',
    image: '/events/hackspain.png',
    description:
      'Hackathon de 36 horas (18 a 20 de septiembre) para unir a los mejores builders jóvenes de España: 250 participantes menores de 30, retos de startups líderes, compute gratis y un gran premio. En la ETSIT de la UPM.',
  },
  {
    title: '3 founders, 3 problemas - No Lazy People Madrid',
    date: '2026-09-18',
    time: '19:00',
    endTime: '22:00',
    location: 'Madrid, ubicación por confirmar',
    url: 'https://luma.com/f8fdiy9t',
    image: '/events/3-founders-3-problemas.png',
    description:
      'Tomás Stambulsky, Luis Rodrigo Orellana y Jesús Alberto comparten qué están construyendo, los errores que han cometido y un problema real que estén resolviendo ahora. Después, la conversación se abre a las 20 personas de la sala y termina con algo de beber, sin networking forzado.',
  },
  {
    title: 'Café Helmcode Madrid',
    date: '2026-09-22',
    time: '17:00',
    endTime: '21:00',
    location: 'Mad Tech Campus, Matadero',
    url: 'https://luma.com/gh5vx0wk',
    image: '/events/cafe-helmcode-madrid.png',
    description:
      'Afterwork de Helmcode para gente que construye con modelos abiertos, con tres charlas cortas sobre diseño de fármacos, monitorización de bloqueos del fútbol y datos para fine-tuning. Después habrá tiempo para compartir proyectos y dudas sobre IA, con café, refrescos y picoteo.',
  },
  {
    title: 'Liderazgo, equipos y desarrollo con IA',
    date: '2026-09-22',
    time: '18:45',
    endTime: '21:00',
    location: 'The Bridge, Plaza Pablo Ruiz Picasso 1',
    url: 'https://gdg.community.dev/events/details/google-gdg-madrid-presents-liderazgo-equipos-y-desarrollo-con-ia/',
    image: '/events/gdg-liderazgo-equipos-ia.png',
    description:
      'Rubén Aguilera presenta L.U.C.I.A., una metodología para integrar la IA en el desarrollo de producto, con una demo en directo. Ana Gil Amor y Elena Guidi hablan de cómo coordinar múltiples equipos y cuidar las relaciones profesionales, con networking al terminar.',
  },
  {
    title: 'Beers & Reliability',
    date: '2026-09-23',
    time: '18:30',
    endTime: '21:00',
    location: 'Hispanoamérica, venue shared with guests',
    url: 'https://luma.com/zb95bhdg',
    image: '/events/beers-reliability.png',
    description:
      'Daniel Afonso from PagerDuty gives a practical talk on chaos engineering: breaking systems on purpose to make them more reliable. Food, drinks and an open bar follow the session.',
  },
  {
    title: "FredCon'26 by Google Cloud",
    date: '2026-09-24',
    time: '09:30',
    endTime: '19:00',
    location: 'Espacio Rastro Madrid, Centro',
    url: 'https://luma.com/4vot95mb',
    image: '/events/fredcon-26.png',
    description:
      'La conferencia de Manfred sobre liderazgo técnico y gestión de equipos reúne a responsables técnicos y equipos de recursos humanos. Habrá sesiones sobre equilibrio salarial, gestión de personas y cómo hacer que ambos lados trabajen mejor juntos.',
  },
  {
    title: 'AI Socratic Madrid - September',
    date: '2026-09-24',
    time: '17:30',
    endTime: '20:00',
    location: 'Experience Design Lab, Distrito Telefónica',
    url: 'https://luma.com/42vour7p',
    image: '/events/ai-socratic-madrid-september.png',
    description:
      'A monthly discussion for people working seriously with AI in Madrid. Jorge Ordovás and Alfonso de la Rocha moderate a conversation based on the latest AI Socratic post, followed by demos and short presentations.',
  },
  {
    title: 'Startup Oasis Innovation Café',
    date: '2026-09-25',
    time: '09:00',
    endTime: '11:00',
    location: 'VEIA Café & Clubhouse, Retiro',
    url: 'https://www.meetup.com/es-es/startup-oasis/events/qsqqxtyjcmbhc/',
    image: '/events/startup-oasis-innovation-cafe.jpg',
    description:
      'Morning coffee for founders, developers, designers and product people. There is no agenda, just breakfast and conversations in English and Spanish.',
  },
  {
    title: 'PostgreSQL partitioning and immutable releases',
    date: '2026-09-28',
    time: '18:50',
    endTime: '20:50',
    location: 'Celonis Office, Tetuán',
    url: 'https://www.meetup.com/es-es/madrid-devops/events/316152297/',
    image: '/events/madrid-devops-postgresql.jpg',
    description:
      'Jorge Argente Ferrero comparte el post-mortem de un incidente en Clarity AI y el rediseño que siguió. La charla cubre particionado declarativo de PostgreSQL, cargas atómicas y releases inmutables.',
  },
  {
    title: 'Construyendo sin filtros #15: Nadie construye solo',
    date: '2026-09-29',
    time: '18:30',
    endTime: '21:00',
    location: 'Aticco Castellana, Chamartín',
    url: 'https://luma.com/bztpl6hb',
    image: '/events/construyendo-sin-filtros-15.png',
    description:
      'Pilar González, de NutriSync Collective, y Carlos de la Lama, de Startup Embassy, hablan sobre encontrar cofounders y el papel de la comunidad en los primeros pasos de una startup. La sesión de Startup Grind Madrid termina con cervezas y conversación entre los asistentes.',
  },
  {
    title: 'Madrid | 48-hour Claude Code Hackathon',
    date: '2026-10-02',
    time: '18:00',
    location: 'Nova Talent office, Tetuán',
    url: 'https://luma.com/claude-dyek',
    image: '/events/claude-code-hackathon-madrid.png',
    description:
      "A 48-hour Claude Code hackathon on agent-to-agent infrastructure, run with Nova Talent and Causa Prima. Around 50 participants will build in teams from Friday evening to Sunday, with three short talks during the weekend.",
  },
  {
    title: 'KERNEL PANIC! #01 Madrid: IA aplicada a escala',
    date: '2026-10-06',
    time: '16:30',
    endTime: '21:00',
    location: 'Casa del Lector, Matadero, Arganzuela',
    url: 'https://luma.com/p50cydsf',
    image: '/events/kernel-panic-01-madrid.png',
    description:
      'Cuatro charlas técnicas sobre IA de código abierto en producción: infraestructura cloud, modelos a escala y agentes de código. Helmcode organiza el encuentro con Hugging Face, InditexTech y Cloudflare; habrá tiempo para conversar al terminar.',
  },
  {
    title: 'GTM cañas Madrid',
    madbuilders: true,
    private: true,
    date: '2026-10-06',
    time: '18:30',
    endTime: '21:30',
    location: 'Madrid',
    url: 'https://luma.com/lvhzfscv',
    image: '/events/gtm-canas-madrid.jpg',
    description:
      'Cañas for people building go-to-market in tech and AI, with the kind of conversations that usually happen after an event.',
  },
  {
    title: 'Seguridad en IA, juegos de rol y soft skills',
    date: '2026-10-08',
    time: '18:30',
    endTime: '21:30',
    location: 'Google Madrid, Plaza Pablo Ruiz Picasso 1, Tetuán',
    url: 'https://gdg.community.dev/events/details/google-gdg-madrid-presents-seguridad-en-ia-juegos-de-rol-y-soft-skills/',
    image: '/events/gdg-seguridad-ia-rol-soft-skills.png',
    description:
      'Mía Salazar explora cómo los juegos de rol ayudan a desarrollar soft skills en equipos de desarrollo, y Carlos Rodríguez López analiza los riesgos de seguridad de agentes, servidores MCP y LLMs con ejemplos de Wiz. El encuentro de GDG Madrid termina con networking.',
  },
  {
    title: 'DevDay Exchange Community Meetup: Madrid',
    date: '2026-10-08',
    time: '18:30',
    endTime: '21:00',
    location: 'CaféOlé! Clubworking, Fernández de los Ríos 3, Chamberí',
    url: 'https://luma.com/bv9i3cgl',
    image: '/events/devday-exchange-madrid.png',
    description:
      "A recap of OpenAI's DevDay announcements, followed by short demos from local builders and time to try the new tools. Bring your laptop to work on a project and compare ideas with other attendees.",
  },
  {
    title: 'Encuentro con Samuel Gil, CEO y General Partner en JME Ventures',
    date: '2026-10-08',
    time: '19:00',
    endTime: '21:30',
    location: 'Calle del Príncipe de Vergara 26, Salamanca',
    url: 'https://luma.com/nwip9952',
    image: '/events/encuentro-samuel-gil-jme.jpg',
    description:
      'El Club de Marketing Innovación y Talento by Pangea organiza un encuentro con Samuel Gil, CEO y General Partner de JME Ventures y autor de Suma Positiva. Compartirá su visión sobre tecnología y emprendimiento a partir de su experiencia acompañando a startups en sus primeras etapas.',
  },
  {
    title: 'Hacktoberfest Hack Day Madrid 2026',
    date: '2026-10-10',
    time: '15:00',
    endTime: '20:00',
    location: 'Centro de Negocios Melior, Diego de León 47, Salamanca',
    url: 'https://hacktoberfest-madrid.vercel.app/',
    image: '/events/hacktoberfest-madrid-2026.jpg',
    description:
      'Hack Day gratuito para construir proyectos open source con modelos y herramientas de IA abiertos. Los equipos se forman allí y la tarde termina con demos; no hace falta llevar una idea cerrada, solo portátil y cargador.',
  },
  {
    title: 'Claude Community x Shakers | HR Tech · Madrid',
    date: '2026-10-13',
    time: '19:00',
    endTime: '20:00',
    location: 'Shakers Madrid, Calle de Zurbano 71, Chamberí',
    url: 'https://luma.com/claude-adr1',
    image: '/events/claude-community-shakers-hr-tech.png',
    description:
      'Encuentro de Claude Community y Shakers sobre el uso de Claude Code y agentes en equipos de recursos humanos. Eusebio Graciani, Pablo Lozano y Ramón Egea compartirán cómo usan estas herramientas en sus productos y para automatizar tareas y revisar procesos.',
  },
  {
    title: 'PyTorch Madrid Kickoff',
    date: '2026-10-14',
    time: '18:00',
    endTime: '20:30',
    location: 'Red Hat, Paseo de la Castellana 259C, La Paz',
    url: 'https://luma.com/uys5qucv',
    image: '/events/pytorch-madrid-kickoff.png',
    description:
      'Primera reunión de PyTorch Madrid, con charlas sobre el ecosistema PyTorch, entrenamiento de agentes e inferencia para sistemas multiagente. También se hablará de modelos pequeños para entender documentos y habrá tiempo para conversar en las oficinas de Red Hat.',
  },
  {
    title: 'La nueva generación de la IA en finanzas',
    date: '2026-10-15',
    time: '11:45',
    endTime: '15:00',
    location: 'Zenit The Studio, Calle de Cartagena 126, Chamartín',
    url: 'https://luma.com/fxr1j097',
    image: '/events/ia-agentica-finanzas-embat.png',
    description:
      'Encuentro de Embat sobre IA agéntica en finanzas. Francesca Fortique, de Anthropic, hablará de agentes en producción; también habrá un panel sobre su uso en banca, una presentación de Embat y tiempo para conversar.',
  },
  {
    title: 'AI Builders Night by Embat & Netlight',
    date: '2026-10-15',
    time: '18:00',
    endTime: '21:00',
    location: 'Embat, Calle de la Basílica 17, Tetuán',
    url: 'https://luma.com/3csk6ah3',
    image: '/events/ai-builders-night-embat-netlight.png',
    description:
      "Embat and Netlight host a prompt-engineering competition at Embat's Madrid office, starting with a talk from Anthropic. Participants will test prompts against practical cases in beginner or advanced tracks, with no coding experience required.",
  },
  {
    title: 'Anatomía de un agente de soporte en producción: del contacto real a la resolución',
    date: '2026-10-15',
    time: '19:00',
    endTime: '20:30',
    location: 'Puerta Innovación, Calle de Toledo 110, Centro',
    url: 'https://luma.com/e43g6p3z',
    image: '/events/agente-soporte-produccion-groupon.jpg',
    description:
      'Daniel Lledó, responsable de ML e IA en Groupon, cuenta cómo llevaron un agente de soporte a producción y qué falló por el camino. Hablará de cómo controlar el contexto y las acciones del agente, y de cómo puede mantenerlo un equipo sin escribir código.',
  },
  {
    title: 'Madrid | Claude Meetup - formato 4x10 (español)',
    date: '2026-10-19',
    time: '19:00',
    endTime: '21:00',
    location: 'Madrid',
    url: 'https://luma.com/claude-7ey9',
    image: '/events/claude-community-shakers-hr-tech.png',
    description:
      'Cuatro ponentes presentan casos de uso de Claude en ciencias de la salud, con diez minutos de charla y cinco de preguntas cada uno. Las sesiones son en español y después hay una hora para conversar; la dirección se comparte con los inscritos.',
  },
  {
    title: "Let's talk about Taste & Design - Taste Labs x ms studio",
    date: '2026-10-22',
    time: '18:30',
    endTime: '20:30',
    location: 'mendesaltaren, Hermanos Álvarez Quintero 2, semisótano A, Justicia',
    url: 'https://luma.com/xe8rdgn7',
    image: '/events/taste-design-taste-labs-ms-studio.png',
    description:
      'Maria T. Bastos and Ana Abreu from Taste Labs join mendesaltaren to discuss taste and judgment in design, whether AI models can learn them, and what that means for designers.',
  },
  {
    title: '#TRG26',
    date: '2026-10-23',
    time: '09:00',
    endTime: '22:30',
    location: 'La Nave, Calle Cifuentes 5, Villaverde',
    url: 'https://www.eventbrite.es/e/entradas-trg26-1985907372410',
    image: '/events/trg26.jpg',
    description:
      'Conferencia sobre software y productos digitales, este año centrada en experiencias prácticas con IA, del 22 al 24 de octubre en La Nave. La jornada principal es el viernes 23; el jueves hay talleres y el sábado se celebra el Community Day.',
  },
  {
    title: 'Madrid | Claude Meetup: GovTech & Fintech',
    date: '2026-10-26',
    time: '18:00',
    endTime: '20:00',
    location: 'Lucernario, Digitaliza Madrid, Comunidad de Madrid',
    url: 'https://luma.com/claude-04sq',
    image: '/events/claude-community-shakers-hr-tech.png',
    description:
      'Encuentro de Claude Madrid con demos sobre el uso de Claude en la administración pública, fintech y activos digitales. Participan Miguel Ángel Domínguez y Alberto Gómez Toribio, con apertura y cierre de Ignacio Azorín y tiempo para preguntas y conversación.',
  },
  {
    title: 'AI Tour Workshop: cómo construimos un repositorio de insights con tres agentes de IA',
    date: '2026-10-27',
    time: '17:30',
    endTime: '19:30',
    location: 'Shakers Madrid, Calle de Zurbano 71, Chamberí',
    url: 'https://luma.com/rb7oeffp',
    image: '/events/ai-tour-workshop-shakers.png',
    description:
      'Ignacio Alonso, Head of Product de Shakers, muestra cómo construyeron un sistema de tres agentes para convertir entrevistas y feedback en insights en Notion, consultar la información y mantenerla actualizada. Incluye una demo y práctica por parejas; trae tu portátil, no hace falta saber programar.',
  },
  {
    title: 'Construyendo sin filtros #16: Levantar ronda, construir agentes y crecer con IA',
    date: '2026-10-27',
    time: '18:30',
    endTime: '21:00',
    location: 'Aticco Castellana, Paseo de la Castellana 268, Chamartín',
    url: 'https://luma.com/eusxkzkb',
    image: '/events/construyendo-sin-filtros-16.png',
    description:
      'David Zafra, cofundador de heydiga, y Maximilian Letón, cofundador y COO de Talky Labs, conversan sobre cómo convertir agentes de IA en productos que consigan clientes e inversión. Borja Vega modera el encuentro de Startup Grind Madrid, con tiempo después para conocer a otros asistentes.',
  },
  {
    title: 'MERGE Madrid 2026',
    date: '2026-10-28',
    time: '09:00',
    endTime: '19:00',
    location: 'Palacio de Cibeles, Plaza de Cibeles 1, Retiro',
    url: 'https://www.mmerge.io/es/merge-madrid-2026',
    image: '/events/merge-madrid-2026.jpg',
    description:
      'Conferencia sobre cripto, blockchain y activos digitales, con bancos, reguladores y empresas del sector. El congreso principal se celebra el 28 y 29 de octubre en el Palacio de Cibeles, precedido por un Institutional Summit el 27 en la Bolsa de Madrid para ponentes y titulares de entradas Business.',
  },
  {
    title: 'Clay Club Madrid: Launch Event',
    date: '2026-10-28',
    time: '18:00',
    endTime: '21:00',
    location: 'Madrid',
    url: 'https://luma.com/bo4cnq0f',
    image: '/events/clay-club-madrid-launch.png',
    description:
      'The first Clay Club Madrid meetup covers how to build a go-to-market system, with demos and a hands-on clinic led by mentors. Bring your laptop for the clinic, or join the networking downstairs.',
  },
  {
    title: 'AI Builders and Databases Madrid',
    date: '2026-11-03',
    time: '18:30',
    endTime: '21:30',
    location: 'AWS, Torre Foster, Paseo de la Castellana 259A, La Paz',
    url: 'https://luma.com/clickh-1qqg',
    image: '/events/ai-builders-databases-madrid.png',
    description:
      'ClickHouse meetup at AWS on real-time analytics, with talks by Daniel Phiri on SQL enrichment and Abed Habli on building data apps with Metabase. Advance registration with ID or passport details is required for building access.',
  },
  {
    title: 'Claude Code Hackathon - Close the Books',
    date: '2026-11-07',
    time: '09:00',
    endTime: '21:00',
    location: 'La Nave, Calle Cifuentes 5, Villaverde',
    url: 'https://luma.com/claude-kggz',
    image: '/events/claude-code-hackathon-close-the-books.png',
    description:
      'A one-day Claude Code hackathon to build an AI finance team that closes the books for a synthetic company, with a challenge and dataset designed by Talky and UCppM. Teams are scored on accounting accuracy, reconciliation, fraud detection and auditability; bring your laptop, with food and drinks provided.',
  },
  {
    title: "Building the Connected Finance Stack: An Evening with Madrid's Finance Leaders",
    date: '2026-11-11',
    time: '18:30',
    endTime: '22:30',
    location: 'Casa Suecia Rooftop, Marqués de Casa Riera 4, Cortes',
    url: 'https://luma.com/4pvdrilp',
    image: '/events/connected-finance-stack-madrid.jpg',
    description:
      'Novutech, Embat and Invopop bring finance and technology leaders together to discuss connecting ERP, e-invoicing and treasury systems, and using AI in daily finance work. An evening of drinks and conversation at Casa Suecia Rooftop, marking Novutech\'s arrival in Spain.',
  },
  {
    title: 'Humans in the Loop · i = 1',
    date: '2026-11-12',
    time: '18:00',
    endTime: '21:00',
    location: 'Orbitant, Torre Emperador, Paseo de la Castellana 259D, planta 9, La Paz',
    url: 'https://luma.com/tx2ao2t6',
    image: '/events/humans-in-the-loop-1.png',
    description: 'DevExpert reúne a desarrolladores que trabajan con IA para compartir experiencias reales en tres charlas propuestas por los asistentes. El encuentro termina con tiempo para conversar.',
  },
  {
    title: 'Madrid vLLM & llm-d AI Inference Meetup',
    date: '2026-11-12',
    time: '18:00',
    endTime: '22:00',
    location: 'MOA Institute, Calle de Dulcinea 4, Tetuán',
    url: 'https://luma.com/gl1d2loa',
    image: '/events/vllm-llm-d-madrid.png',
    description:
      'Red Hat and NVIDIA host talks on open source inference with vLLM, multimodal serving with vLLM-omni, safe agentic systems and distributed inference on Kubernetes with llm-d. Registration closes 24 hours before the event; bring photo ID for entry.',
  },
  {
    title: 'Construyendo sin filtros #17: ¿Cómo se decide la inversión dentro del venture capital?',
    date: '2026-11-18',
    time: '18:15',
    endTime: '21:15',
    location: 'Aticco Castellana, Paseo de la Castellana 268, Chamartín',
    url: 'https://luma.com/2zaj58ny',
    image: '/events/construyendo-sin-filtros-17.png',
    description:
      'Jacobo Wirz Rivera (Encomenda), Nicolás Campo Ros (Lanai Ventures) y Javier Sánchez-Marco (APTKI) explican cómo evalúan startups y qué buscan antes de invertir. Borja Vega modera la conversación de Startup Grind Madrid, con preguntas del público y tiempo para conocer a otros asistentes.',
  },
  {
    title: 'Grok Bot x Tuyo Workshop - Madrid #1',
    date: '2026-11-19',
    time: '19:00',
    endTime: '21:30',
    location: 'Tuyo HQ, Chamartín',
    url: 'https://luma.com/grokbotmadrid2',
    image: '/events/grok-bot-tuyo-workshop.png',
    description:
      'Taller para construir con Grok Bot en las oficinas de Tuyo, con un reto opcional: probar un agente que haga pagos o transferencias con dinero real. Trae el portátil y una cuenta de Grok Bot; al final habrá demos voluntarias.',
  },
  {
    title: '2 founders, 2 problemas - No Lazy People Madrid #002',
    date: '2026-11-20',
    time: '17:00',
    endTime: '20:00',
    location: 'Madrid',
    url: 'https://luma.com/syi74ogy',
    image: '/events/2-founders-2-problemas-no-lazy-people-002.png',
    description:
      'Dos fundadores comparten sus proyectos y un problema real con un grupo de 20 personas, que podrán hacer preguntas y aportar ideas tras cada intervención. El encuentro termina tomando algo; la ubicación exacta se comunica a los asistentes antes del evento.',
  },
  {
    title: "Founder's Day",
    date: '2026-11-21',
    time: '16:00',
    endTime: '20:00',
    location: 'Madrid',
    url: 'https://luma.com/44bn0693',
    image: '/events/founders-day-madrid.jpg',
    private: true,
    description:
      'Baby VC, Acurio Ventures and Mission bring startup founders and people looking to join their teams together for talks and networking. Maex Ament of Causa Prima and Guli Moreno of Capchase and Exponential Fellowship share their experiences building companies.',
  },
  {
    title: 'AI Socratic Madrid - November',
    date: '2026-11-25',
    time: '17:30',
    endTime: '20:00',
    location: 'Experience Design Lab, Distrito Telefónica, Ronda de la Comunicación 22',
    url: 'https://luma.com/cbj31ib5',
    image: '/events/ai-socratic-madrid-november.png',
    description:
      'Jorge Ordovás and Alfonso de la Rocha moderate a discussion on recent AI developments, followed by demos and short presentations from attendees. The event runs in English unless everyone speaks Spanish; registration requires host approval.',
  },
  {
    title: 'Exponential Beers: Miki Palet - Zernio',
    date: '2026-11-25',
    time: '19:30',
    endTime: '22:30',
    location: 'Mad Tech Campus, Matadero',
    url: 'https://luma.com/nhbe2auv',
    image: '/events/exponential-beers-miki-palet-zernio.png',
    description:
      'Miki Palet, fundador y CEO de Zernio, cuenta cómo arrancó la compañía sin financiación externa y comparte su experiencia construyendo infraestructura para agentes. El encuentro de Exponential incluye preguntas del público, pizzas y bebidas.',
  },
  {
    title: 'Tertulia + Networking en Madrid | Itnig',
    date: '2026-11-26',
    time: '18:00',
    endTime: '22:00',
    location: 'Mutua Madrileña, Paseo de la Castellana 33, Chamberí',
    url: 'https://itnig.net/events/d23d2553-81da-4b2d-9b51-d099146cc4b2/',
    image: '/events/itnig-tertulia-madrid-noviembre.webp',
    description:
      'Jordi Romero, Bernat Farrero y Marcel Queralt comentan la actualidad tecnológica en una tertulia de Itnig grabada en directo. Después hay preguntas del público, un pitch de una startup que busca inversión y tiempo para conversar.',
  },
  {
    title: 'BRASAS',
    date: '2026-11-26',
    time: '18:30',
    endTime: '22:30',
    location: 'Madrid',
    url: 'https://luma.com/yuyr29dn',
    image: '/events/brasas-founders-cloudflare.png',
    description:
      'Cena alrededor de una barbacoa para 24 founders, con Cloudflare, para compartir experiencias y decisiones sobre sus proyectos. Cada participante trae un problema o algo que haya aprendido; las plazas se solicitan y requieren selección.',
  },
  {
    title: 'Dar cuerpo a la IA: integrando LLMs en la robótica del mundo real',
    date: '2026-11-26',
    time: '19:00',
    endTime: '20:30',
    location: 'Puerta Innovación, Calle de Toledo 110, La Latina',
    url: 'https://luma.com/dr5oz7ra',
    image: '/events/dar-cuerpo-ia-llms-robotica.jpg',
    description:
      'Iñaki Dellibarda Varela, investigador del CAR (CSIC-UPM), comparte cómo integra LLMs y sistemas multiagente en robots de rehabilitación. La charla recorre ejemplos reales de percepción corporal, traducción de instrucciones en acciones y adaptación mediante la información del entorno.',
  },
  {
    title: 'DevFest Madrid 2026',
    date: '2026-11-27',
    time: '15:30',
    endTime: '21:30',
    location: 'Celonis, Plaza de Manuel Gómez-Moreno 2, Tetuán',
    url: 'https://gdg.community.dev/events/details/google-gdg-madrid-presents-devfest-madrid-2026/',
    image: '/events/devfest-madrid-2026.png',
    description:
      'Encuentro de GDG Madrid para aprender sobre desarrollo y conocer a otros profesionales de la comunidad en las oficinas de Celonis. La agenda y los ponentes se anunciarán próximamente.',
  },
  {
    title: 'AI Builders Dinner · Madrid',
    date: '2026-11-27',
    time: '20:00',
    endTime: '22:30',
    location: 'Madrid, restaurante por confirmar',
    url: 'https://luma.com/gi02lxa4',
    image: '/events/ai-builders-dinner-madrid.jpg',
    private: true,
    description:
      'An informal dinner for people building with AI in and around Madrid to talk about their projects and where AI is heading. Each person pays for their own food and drinks.',
  },
  {
    title: 'Claude Community × HappyRobot Hackathon: Agents coaching agents',
    date: '2026-11-28',
    time: '09:00',
    endTime: '18:00',
    location: 'HappyRobot Madrid Office, Colón',
    url: 'https://luma.com/claude-82uv',
    image: '/events/claude-happyrobot-hackathon.png',
    description:
      'Teams use Claude Code to build an agent that reviews lost sales calls and tests changes to a HappyRobot sales agent. Judges score the results on simulated buyers and look at how safely each team tests and rolls back changes.',
  },
  {
    title: 'Ahead x BBVA',
    date: '2026-12-02',
    time: '18:30',
    endTime: '21:00',
    location: 'Casa del Lector, Paseo de la Chopera 14, Matadero',
    url: 'https://luma.com/x2sypn9e',
    image: '/events/ahead-bbva.png',
    description:
      'José Méndez, Ricardo Barrera, Alejandro Sotillet y Alejandro Díaz cuentan cómo la IA está cambiando los equipos de producto y el sistema de diseño de BBVA. Después, José y Ricardo conversan con Salvador Serrano, de Modulor Studios, y el público; el encuentro termina tomando algo juntos.',
  },
  {
    title: 'MadUX - When The Old System Feels Faster',
    date: '2026-12-08',
    time: '18:00',
    endTime: '21:30',
    location: 'SANTANERA Speciality Coffee, Avenida de América 27, local A',
    url: 'https://luma.com/05ennwg2',
    image: '/events/madux-old-system-faster.png',
    description:
      'Dea Minadze discusses designing internal banking tools and why experienced staff can prefer a familiar system even when its replacement takes fewer clicks. MadUX celebrates its first anniversary with this free talk in English.',
  },
  {
    title: 'Terapia de grupo de la IA · Consumo a escala: qué funcionó, qué no y qué aprendimos',
    date: '2026-12-10',
    time: '12:30',
    endTime: '15:00',
    location: 'Shakers Madrid, Calle de Zurbano 71, Chamberí',
    url: 'https://luma.com/0vjam7nn',
    image: '/events/shakers-terapia-ia-consumo-escala.png',
    private: true,
    description:
      'Responsables técnicos de Aurgi, Nestlé y Civitatis comparten qué aplicaciones de IA han llevado a producción y qué pilotos han fallado en retail y gran consumo, con Eduardo García-Garzón como moderador. Encuentro privado para responsables técnicos y de producto, con preguntas del público y comida al terminar.',
  },
  {
    title: 'Humans in the Loop · i = 2',
    date: '2026-12-10',
    time: '18:00',
    endTime: '21:00',
    location: 'Orbitant, Torre Emperador, Paseo de la Castellana 259D, planta 9',
    url: 'https://luma.com/tn5fry9e',
    image: '/events/humans-in-the-loop-2.png',
    description:
      'DevExpert reúne a desarrolladores para compartir experiencias con IA: cómo verificar el código de los agentes y mantener la seguridad, la calidad y el conocimiento del equipo. Charlas de Roberto Morais, Dachi Gogotchuri y Gabriel Becerra, con tiempo para conversar al terminar.',
  },
  {
    title: 'Madrid | Claude Meetup | Aniversario MCP',
    date: '2026-12-11',
    time: '18:00',
    endTime: '20:30',
    location: 'Igeneris, Calle de Larra 12, 1D, Justicia',
    url: 'https://luma.com/claude-dxqk',
    image: '/events/claude-meetup-aniversario-mcp.png',
    description:
      'María García-Puente y Javi Gascón explican cómo crear un MCP y qué puede aportar a un negocio, con el conector de datos de medicamentos de la AEMPS como ejemplo. Después, los asistentes entran desde Claude a un bar MCP con mesas temáticas; trae portátil y tu cuenta de Claude.',
  },
  {
    title: 'Claude Community × Nova Hackathon: Reinventing Networking',
    date: '2026-12-11',
    time: '18:00',
    location: 'Nova Talent Madrid Office',
    url: 'https://luma.com/claude-xmxw',
    image: '/events/claude-nova-hackathon.png',
    description:
      'A Claude Code hackathon from December 11 to 13 to build working prototypes that rethink how professionals meet and connect, using a dataset and talent search API from Nova. Doors open Friday at 18:00, with demos on Sunday at 15:00; bring your laptop, and food and drinks are provided.',
  },
  {
    title: 'AI Founders Week · Día 1 🚀',
    date: '2026-12-14',
    time: '15:00',
    endTime: '20:00',
    location: 'Madrid Innovation Lab, Calle de Bravo Murillo 39, Chamberí',
    url: 'https://luma.com/yy235k2y',
    image: '/events/ai-founders-week-dia-1.png',
    description:
      'Primera jornada de AI Founders Week, con coworking y un taller de Grok Bot para investigar y validar una idea antes de construir el MVP. Después hay trabajo individual o en equipo y una Builder Clinic para recibir comentarios de expertos y otros participantes; trae portátil.',
  },
  {
    title: 'Meetup Xmas Edition: IA y Accesibilidad en Proyectos Legacy',
    date: '2026-12-14',
    time: '18:45',
    endTime: '21:00',
    location: 'Next Digital, Paseo de la Habana 9, Madrid',
    url: 'https://gdg.community.dev/events/details/google-gdg-madrid-presents-meetup-xmas-edition-ia-y-accesibilidad-en-proyectos-legacy/',
    image: '/events/gdg-madrid-banner.png',
    description:
      'Moisés Martínez abre el encuentro de GDG Madrid con una charla sobre IA. Después, Arantxa Delgado explica cómo mejorar la accesibilidad de aplicaciones existentes con cambios pequeños.',
  },
  {
    title: 'Construyendo sin filtros #18: De tu bolsillo a la primera ronda',
    date: '2026-12-15',
    time: '18:30',
    endTime: '21:00',
    location: 'Aticco Castellana, Paseo de la Castellana 268, Chamartín',
    url: 'https://luma.com/zwnvbhmn',
    image: '/events/construyendo-sin-filtros-18.png',
    description:
      'Emilio Froján (Velca) y Javier Ausín (Bcas) cuentan cómo decidieron cuándo buscar inversión externa y qué aprendieron al preparar su primera ronda. Después habrá preguntas del público y tiempo para conocer a otros fundadores.',
  },
  {
    title: 'Cañas a la Madrileña XVII - Xmas Edition',
    date: '2026-12-16',
    time: '19:00',
    endTime: '22:00',
    location: 'Mad Tech Campus, Paseo de la Chopera 14, Matadero',
    url: 'https://luma.com/zo9m7xvk',
    image: '/events/canas-a-la-madrilena-xvii.jpg',
    description:
      'Cañas a la Madrileña despide el año en Matadero con una tarde para tomar algo y conocer a otras personas que trabajan en tecnología o están montando una empresa en Madrid.',
  },
  {
    title: 'Innobar: Financiación pública para startups',
    date: '2027-01-12',
    time: '18:00',
    endTime: '20:30',
    location: 'The Irish Rover, Avenida de Brasil 7, Madrid',
    url: 'https://www.eventbrite.es/e/entradas-innobar-financiacion-publica-para-startups-1995455172136',
    image: '/events/innobar-financiacion-publica.jpg',
    description:
      'Fundación madri+d reúne a emprendedores y especialistas para hablar de qué ayudas públicas encajan con cada startup y cómo preparar la solicitud. Después habrá bebida y picoteo.',
  },
  {
    title: 'AI Socratic Madrid x IE University - CGC',
    date: '2027-01-14',
    time: '17:30',
    endTime: '20:00',
    location: 'IE University, IE Tower, Paseo de la Castellana 259E, Madrid',
    url: 'https://luma.com/5ac4ppqw',
    image: '/events/ai-socratic-madrid-ie-cgc.png',
    description:
      'Can Europe protect itself from AI-driven cyberattacks through regulation alone? AI Socratic Madrid and IE University’s Center for the Governance of Change host a discussion about who sets the rules and who takes responsibility when an AI agent attacks.',
  },
  {
    title: 'Humans in the Loop · i = 3',
    date: '2027-01-14',
    time: '18:00',
    endTime: '21:00',
    location: 'Torre Emperador Castellana, planta 3, Paseo de la Castellana 259D, Madrid',
    url: 'https://luma.com/73m2lryt',
    image: '/events/humans-in-the-loop-3.png',
    description:
      'En el tercer encuentro de DevExpert, quienes programan con IA cuentan en tres charlas qué les funciona y qué les falla. A partir de las 20:00 habrá una hora para conversar con los demás asistentes.',
  },
  {
    title: 'Bases de datos sin miedo y robots que razonan con Gemini',
    date: '2027-01-20',
    time: '18:45',
    endTime: '21:00',
    location: 'Celonis SL, Plaza de Manuel Gómez-Moreno 2, Madrid',
    url: 'https://gdg.community.dev/events/details/google-gdg-madrid-presents-bases-de-datos-sin-miedo-y-robots-que-razonan-con-gemini/',
    image: '/events/gdg-madrid-banner.png',
    description:
      'Carlos Hernández Martín y Francisco Barbeito dan dos charlas en castellano en GDG Madrid. Una trata de cómo migrar mil millones de documentos sin interrumpir el servicio y la otra, de cómo usar Gemini para que un robot interprete su entorno en 3D y se mueva en él.',
  },
];
