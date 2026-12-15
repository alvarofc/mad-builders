// One entry per event. To add a new event: drop a folder of photos in
// src/assets/events/<slug>/ (with a cover.jpeg or cover.png) and add an entry here.
//
// This is the SINGLE source of truth for mad.builders' own events. It powers
// the home-page past-events grid AND the /madrid calendar widget — `madrid.astro`
// reads this list, tags each entry `madbuilders: true`, and merges it with the
// external (other communities') events in `calendar.ts`. So you only edit one
// place: add the event here and it shows up in both.
//
// The cover for the calendar is resolved automatically from
// src/assets/events/<slug>/cover.jpeg or cover.png, so no separate image path is needed.
//
// Adding an event from a link: see the "Adding an event from just a link"
// workflow in `calendar.ts`. Read the event page and write `blurb` as a 1-2
// sentence summary in the event's own language (it
// doubles as the calendar description), backfill `time`/`endTime`/`location`,
// and set `private: true` only for genuinely private or invite-only events.
export interface CommunityEvent {
  slug: string;
  title: string;
  date: string; // ISO 'YYYY-MM-DD' (local Madrid date)
  luma: string;
  blurb?: string; // doubles as the calendar event's description
  coverPosition?: string; // CSS object-position for posters that need a custom crop
  // The fields below feed the /madrid calendar widget (all optional).
  time?: string; // 'HH:MM' 24h, Madrid local — start
  endTime?: string; // 'HH:MM' 24h, Madrid local
  location?: string; // venue / area
  private?: boolean; // invite-only event — flagged in the calendar
}

export const events: CommunityEvent[] = [
  {
    slug: 'mad-builders-cafe-ai-founders-week',
    title: 'mad.builders café X AI Founders Week',
    date: '2026-12-17',
    time: '10:00',
    endTime: '14:00',
    location: 'Madrid Innovation Lab, Calle de Bravo Murillo 39, Chamberí',
    luma: 'https://luma.com/pc0lcrrv',
    blurb:
      'Bring your laptop and work alongside other founders at our last café of the year. Join the talks on the main stage or show what you’re building, even if it’s still a work in progress.',
  },
  {
    slug: 'madrid-open-vol-1',
    title: 'Madrid Open - Vol.1',
    date: '2026-10-03',
    time: '09:00',
    endTime: '21:00',
    location: 'Mad Tech Campus, Matadero',
    luma: 'https://luma.com/2js2w670',
    blurb:
      'A one-day build challenge for 40 people. Teams of three will work on real datasets and unsolved problems from Talky, Reversa and Tunen, using any stack or model.',
  },
  {
    slug: 'grok-bot-madrid',
    title: 'Grok Bot Madrid Meetup',
    date: '2026-09-29',
    time: '17:30',
    endTime: '21:30',
    location: 'Plaza del Callao, Centro',
    luma: 'https://luma.com/grokbotmadrid1',
    blurb:
      'Taller práctico para probar Grok Bot y construir bots que resuelvan un reto o automaticen una tarea. Trae portátil o móvil; habrá créditos para usar durante el evento, demos de la comunidad y picoteo al terminar.',
  },
  {
    slug: 'exponential-beers-francois-derbaix',
    title: 'Exponential Beers: François Derbaix',
    date: '2026-09-28',
    time: '19:30',
    endTime: '21:30',
    location: 'mad.builders hub, Centro',
    luma: 'https://luma.com/pz3otdck',
    coverPosition: 'center 15%',
    private: true,
    blurb:
      'François Derbaix, cofundador y co-CEO de Indexa Capital, contó cómo construyeron la empresa y respondió preguntas del público. Exponential organizó el encuentro en el hub con el apoyo de Acurio Ventures.',
  },
  {
    slug: 'spec-kitty',
    title: 'Spec Kitty: Structured AI Coding for Teams',
    date: '2026-09-22',
    time: '18:00',
    endTime: '19:00',
    location: 'Plaza del Callao, Centro',
    luma: 'https://luma.com/homsbdzv',
    blurb:
      'A hands-on workshop with Spec Kitty creator Robert Douglas on giving AI coding agents a spec, plan and reviewable workflow. See how it works in an existing codebase and what adoption looks like for a real team.',
  },
  {
    slug: 'cafe-compute-madrid',
    title: 'Cafe Compute: Madrid',
    date: '2026-09-19',
    time: '10:30',
    endTime: '18:00',
    location: 'Madrid',
    luma: 'https://luma.com/stmnfvqi',
    blurb:
      'A day of coworking in a Madrid coffee shop, with AI talks and demos from Cerebras, OpenAI, Mastra and local builders. Bring your laptop to work on a project, share what you are building and try things out with OpenAI credits for attendees.',
  },
  {
    slug: 'ingenieria-agentica-seria',
    title: 'Ingeniería agéntica seria',
    date: '2026-09-17',
    time: '17:00',
    endTime: '21:00',
    location: 'Madrid',
    luma: 'https://luma.com/h6z7na7z',
    coverPosition: 'center 18%',
    blurb:
      'Una charla técnica con Alejandro Vidal sobre agentes, feedback y observabilidad en proyectos reales. Para perfiles técnicos y de producto que ya trabajan con IA.',
  },
  {
    slug: 'omarchy-spain-madrid',
    title: 'Omarchy Spain - Madrid',
    date: '2026-09-16',
    time: '19:00',
    endTime: '21:30',
    location: 'Plaza del Callao, Centro',
    luma: 'https://luma.com/f8kpok4h',
    blurb:
      'The first Omarchy meetup in Madrid. Bring your laptop to compare setups, swap themes and plugins, help with installs and talk Linux, open source and whatever you are building.',
  },
  {
    slug: 'hermes-fde-madrid',
    title: 'Hermes FDE Madrid',
    date: '2026-08-25',
    time: '18:30',
    endTime: '19:30',
    location: 'Plaza del Callao, Centro',
    luma: 'https://luma.com/ba193a1o',
    blurb:
      'Sesión presencial y retransmitida en X sobre cómo llevar agentes Hermes a entornos empresariales reales: conexión con herramientas existentes, experiencia de usuario para perfiles no técnicos y el papel del software abierto frente a los grandes laboratorios.',
  },
  {
    slug: 'openai-build-week',
    title: 'OpenAI Build Week Madrid',
    date: '2026-07-15',
    time: '18:30',
    endTime: '21:00',
    location: 'Plaza del Callao, Centro',
    luma: 'https://luma.com/575tlio7',
    coverPosition: 'center 10%',
    blurb: 'A Codex update followed by one evening to build and share what we shipped.',
  },
  {
    slug: 'company-brain',
    title: 'Building an AI Company Brain',
    date: '2026-06-11',
    time: '15:00',
    endTime: '16:30',
    location: 'Plaza del Callao, Centro',
    luma: 'https://luma.com/kkp98uir',
    blurb: 'Hands-on session on wiring company knowledge into agents.',
  },
  {
    slug: 'techieclub',
    title: 'mad builders × techieclub café',
    date: '2026-05-16',
    time: '09:00',
    endTime: '18:00',
    luma: 'https://luma.com/s6q7bzcv',
    blurb: 'Coffee, demos and a packed house with techieclub.',
  },
  {
    slug: 'metabase',
    title: 'Sameer Al-Sakran (Metabase)',
    date: '2026-05-13',
    time: '18:00',
    endTime: '20:00',
    luma: 'https://luma.com/17g246ut',
    blurb: 'Fireside with the Metabase CEO on open source and data.',
  },
  {
    slug: 'causa-prima',
    title: 'Maex & Philip (Causa Prima)',
    date: '2026-05-12',
    time: '19:30',
    endTime: '22:30',
    luma: 'https://luma.com/ujkd7upq',
    blurb: 'A conversation with the Causa Prima founders.',
  },
  {
    slug: 'zero-to-agent',
    title: 'Vercel: Zero to Agent',
    date: '2026-04-25',
    time: '18:00',
    endTime: '21:00',
    location: 'Plaza del Callao, Centro',
    luma: 'https://luma.com/lxh33wab',
    blurb: 'Build an AI agent from scratch in one afternoon.',
  },
  {
    slug: 'ship-10x',
    title: 'Ship 10x: The AI-Native Dev Stack',
    date: '2026-04-22',
    time: '18:00',
    endTime: '20:30',
    luma: 'https://luma.com/48a8uek4',
    blurb: 'The tooling that lets small teams ship like big ones.',
  },
  {
    slug: 'gtm-hackathon',
    title: 'Lovable: GTM Hackathon',
    date: '2026-04-15',
    time: '18:00',
    endTime: '21:00',
    location: 'Plaza del Callao, Centro',
    luma: 'https://luma.com/9ulrsqir',
    blurb: 'One day to build your go-to-market machine.',
  },
  {
    slug: 'openclaw',
    title: 'OpenClaw: Beyond the Hype',
    date: '2026-04-08',
    time: '19:00',
    endTime: '21:30',
    location: 'Plaza del Callao, Centro',
    luma: 'https://luma.com/0hfofmox',
    blurb: 'What personal AI agents are actually good for, live.',
  },
  {
    slug: 'adeyemi',
    title: 'Adeyemi Ajao (Base10, Tuenti)',
    date: '2026-02-26',
    time: '18:30',
    endTime: '20:30',
    luma: 'https://luma.com/1622yu92',
    blurb: 'Fireside with the Base10 co-founder and Tuenti alum.',
  },
  {
    slug: 'revenuecat',
    title: 'Miguel Carranza (RevenueCat)',
    date: '2025-12-18',
    time: '19:00',
    endTime: '22:30',
    luma: 'https://luma.com/gem6u4es',
    blurb: 'Scaling engineering at RevenueCat, from Madrid.',
  },
];

// Companies we have co-hosted events with. `name` matches the logo file in
// src/assets/logos/friends/<name>.*
export interface Cohost {
  name: string;
  url: string;
}

export const cohosts: Cohost[] = [
  { name: 'cerebras', url: 'https://www.cerebras.ai/' },
  { name: 'cursor', url: 'https://cursor.com/' },
  { name: 'vercel', url: 'https://vercel.com/' },
  { name: 'metabase', url: 'https://www.metabase.com/' },
  { name: 'revenuecat', url: 'https://www.revenuecat.com/' },
  { name: 'clawcon', url: 'https://www.claw-con.com/' },
];
