export type ProjectKind =
  | 'company'
  | 'commercial'
  | 'client-in-progress'
  | 'concept-for-sale'
  | 'redesign-concept'
  | 'passion'

export const projectKindLabel: Record<ProjectKind, string> = {
  'company': 'My company',
  'commercial': 'Client build',
  'client-in-progress': 'Client build · in progress',
  'concept-for-sale': 'Concept · open for purchase',
  'redesign-concept': 'Redesign concept',
  'passion': 'Passion project',
}

export type DeviceKind = 'laptop' | 'phone' | 'display' | 'combo'

export interface ProjectStory {
  heading: string
  body: string
}

export interface Project {
  id: string
  title: string
  kind: ProjectKind
  platform: string
  summary: string
  intro: string
  device: DeviceKind
  screenAlt: string
  stack: string[]
  live: string
  repo?: string
  repoPrivate?: boolean
  stories: ProjectStory[]
}

export const projects: Project[] = [
  {
    id: 'kaga-systems',
    title: 'Kaga Systems',
    kind: 'company',
    platform: 'Web',
    summary: 'The site for my company: what we build, how a project runs, and starting prices.',
    intro:
      'Kaga Systems is my company. It builds websites, business apps and AI automation for Kampala businesses and regional organisations, and this is the site that sells it.',
    device: 'laptop',
    screenAlt: 'Kaga Systems home page with a project flow beside the headline',
    stack: ['Next.js', 'React', 'GSAP', 'Lenis', 'WebGL'],
    live: 'https://kaga-systems.vercel.app',
    stories: [
      {
        heading: 'The pitch',
        body: 'The hero pairs the offer with a project flow, showing the steps and the two checkpoints where a client approves the work.',
      },
      {
        heading: 'Three builds, priced',
        body: 'Each service shows a starting price on the page. Care after launch is priced once the project is complete.',
      },
      {
        heading: 'Two numbers',
        body: 'Every build is aimed at what comes in or what goes out, so each service is explained by the money it makes or saves.',
      },
      {
        heading: 'A free audit',
        body: 'Visitors can send their current site and get the same checks I run before every launch, explained in plain language.',
      },
      {
        heading: 'Ready-made designs',
        body: 'Finished concepts, Cheers among them, can be fitted to a brand and launched for less than a build from scratch.',
      },
      {
        heading: 'Labelled for what it is',
        body: 'Client builds, concepts and passion projects sit together, each one marked honestly.',
      },
      {
        heading: 'You approve every stage',
        body: 'Clients see the work at every stage, and nothing launches until they agree it is ready.',
      },
      {
        heading: 'An estimator',
        body: 'Pick a service, add what you need and see a starting price in UGX. The fixed quote follows a short call.',
      },
    ],
  },
  {
    id: 'my-land-vault',
    title: 'My Land Vault',
    kind: 'passion',
    platform: 'Web and mobile',
    summary: 'Map your land in Uganda and keep its papers in one encrypted vault.',
    intro:
      'A personal land manager for Uganda. You map your plots and keep their titles, documents and photos in one place, encrypted before anything leaves your device. Every plot in these screenshots is made-up demo data.',
    device: 'combo',
    screenAlt: 'My Land Vault, a closed steel vault door with an unlock button',
    stack: ['React', 'TypeScript', 'Three.js', 'Supabase', 'Google Maps'],
    live: 'https://myland-ai.vercel.app',
    repoPrivate: true,
    stories: [
      {
        heading: 'The vault door',
        body: 'The app opens on a 3D vault door. A passkey and a one-time code unlock it, and it locks itself again after 30 minutes idle.',
      },
      {
        heading: 'Every plot, in full',
        body: 'Plots are grouped by district with size, tenure and title status. One drawer holds the value in UGX, land use, notes, documents and photos. Boundaries come in from GeoJSON, coordinates, a UTM paste or a traced deed plan.',
      },
      {
        heading: 'Encrypted, on any screen',
        body: 'Names, coordinates, amounts and files are encrypted before they are stored, and 24 recovery words restore access in a new browser.',
      },
    ],
  },
  {
    id: 'the-venue-menu',
    title: 'The Venue Menu',
    kind: 'commercial',
    platform: 'Web',
    summary: 'Wedding and introduction venues around Kampala, chosen by Hellen Mugisha.',
    intro:
      'A venue guide for weddings and introductions in and around Kampala, curated by Hellen Mugisha of Kaga Gardens. I built it end to end and still run it.',
    device: 'phone',
    screenAlt: 'The Venue Menu on a phone, with venue cards on a map',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'Zustand'],
    live: 'https://the-venue-menu.vercel.app',
    repoPrivate: true,
    stories: [
      {
        heading: 'Built to compare',
        body: 'Couples compare venues side by side, save their favourites and contact each venue directly.',
      },
      {
        heading: 'Real ratings',
        body: 'Venue cards carry their Google rating and review count, pulled in by a data pipeline from Google Places.',
      },
      {
        heading: 'The menu',
        body: 'The full list reads like a menu card. Kaga Gardens manages it from an admin dashboard I built on Supabase.',
      },
      {
        heading: 'A person behind it',
        body: 'Every venue on the menu is chosen by Hellen Mugisha.',
      },
      {
        heading: 'What comes next',
        body: 'It is venues only for now. Couples can say what they want next, and venue owners can ask to be listed.',
      },
    ],
  },
  {
    id: 'etaxi',
    title: 'eTaxi',
    kind: 'passion',
    platform: 'Web',
    summary: 'A scroll story pitching electric 14-seater taxis for Kampala.',
    intro:
      'A concept pitch for electric public taxis in Kampala, told as one scroll story with a rider app, a 44-page proposal and a 5-page summary behind it. No eTaxis are running yet.',
    device: 'laptop',
    screenAlt: 'eTaxi home page with a white electric minibus taxi',
    stack: ['TypeScript', 'Vite', 'GSAP'],
    live: 'https://etaxi-iota.vercel.app',
    repo: 'https://github.com/TheyloveShaka/etaxi',
    stories: [
      {
        heading: 'The taxi you know',
        body: 'The pitch starts from the blue and white vans people flag down every day, not from a foreign gadget.',
      },
      {
        heading: 'One scroll, six stages',
        body: 'The van drives down a vertical road past six stages of a ride, run by one scrubbed GSAP timeline with no pinned sections.',
      },
      {
        heading: 'Honest numbers',
        body: 'The page says no eTaxis run yet, fares on the phone screens are examples, and the taxi count and van price stay open.',
      },
      {
        heading: 'The proposal behind it',
        body: 'A 44-page proposal and a 5-page executive summary, with 124 cited sources, back the site.',
      },
      {
        heading: 'Everyone gets the story',
        body: 'Reduced-motion, Save-Data and no-JavaScript visitors get the same story as a static stack, which is what these screenshots show.',
      },
    ],
  },
  {
    id: 'irongrid',
    title: 'Irongrid Builders',
    kind: 'client-in-progress',
    platform: 'Web',
    summary: 'A site for a Kampala building contractor, where scrolling builds the house.',
    intro:
      'The website for Irongrid Builders Co. Ltd, a construction company in Lubowa, Kampala. The build is in progress, with launch planned for 31 December 2026.',
    device: 'display',
    screenAlt: 'Irongrid Builders home page, headline over a plot ready for building',
    stack: ['Next.js', 'React', 'GSAP', 'Lenis'],
    live: 'https://theyloveshaka.github.io/irongrid-builders/',
    repoPrivate: true,
    stories: [
      {
        heading: 'Scroll to build',
        body: 'The hero builds a house from an empty plot as you scroll: 127 illustrated frames on desktop and 64 on mobile.',
      },
      {
        heading: 'Labelled as illustration',
        body: 'The build is generated artwork, not a client project, and its alt text says so.',
      },
      {
        heading: 'Only what they can back up',
        body: 'Irongrid was founded in 2025, so the site makes no claims the client cannot support, and every number comes from them.',
      },
      {
        heading: 'Their brand, kept',
        body: 'The client\'s official logo and their typeface, Nohemi, run through every section.',
      },
      {
        heading: 'From plot to keys',
        body: 'The process section walks a client from an empty plot to the keys of a finished home.',
      },
      {
        heading: 'Orange, where it counts',
        body: 'The client asked for orange, so it marks the call to action and a few small accents against the navy.',
      },
      {
        heading: 'In progress',
        body: 'The site is still being built with the client, ahead of launch.',
      },
    ],
  },
  {
    id: 'cheers',
    title: 'Cheers',
    kind: 'concept-for-sale',
    platform: 'Web',
    summary: 'A liquor shop site with a full menu and a WhatsApp order cart.',
    intro:
      'A liquor shop website, ready to fit a real shop: a homepage of collections and services, and a full menu page that sends orders over WhatsApp.',
    device: 'phone',
    screenAlt: 'Cheers Liquor Shop on a phone, the name over a lit bar shelf',
    stack: ['Vite', 'Preact', 'GSAP'],
    live: 'https://cheers-liquor-shop.vercel.app',
    repoPrivate: true,
    stories: [
      {
        heading: 'Set like a label',
        body: 'Bodoni Moda for display and Manrope for text, on warm off-white and ink with gold accents.',
      },
      {
        heading: 'Collection rails',
        body: 'The homepage runs collection rails, shop by brand and by category, photo banners and a contact band.',
      },
      {
        heading: 'Ready for a real shop',
        body: 'Contact details, the menu and photography live in data files, so a shop can swap in its own.',
      },
      {
        heading: 'Prices in UGX',
        body: 'The menu and its prices in UGX come from one data file.',
      },
      {
        heading: 'Order on WhatsApp',
        body: 'The menu page collects bottles in a cart and hands the order to WhatsApp.',
      },
      {
        heading: 'Motion in two places',
        body: 'GSAP runs the clinking intro and the order hand-off, and nothing else.',
      },
      {
        heading: 'Runs anywhere',
        body: 'Hash routes let the whole site run on any static host.',
      },
    ],
  },
  {
    id: 'uwa',
    title: 'Uganda Wildlife Authority',
    kind: 'redesign-concept',
    platform: 'Web',
    summary: 'A speculative redesign of the front page of ugandawildlife.org.',
    intro:
      'A speculative redesign of ugandawildlife.org, not affiliated with, commissioned by or endorsed by UWA. The photographs are UWA\'s own and stand in for the design.',
    device: 'laptop',
    screenAlt: 'Uganda Wildlife Authority redesign, hippos in tall grass behind the headline',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    live: 'https://theyloveshaka.github.io/uwa-redesign/',
    repo: 'https://github.com/TheyloveShaka/uwa-redesign',
    stories: [
      {
        heading: 'One thesis',
        body: 'The hero says one thing: a single headline, a single button and footage, with no search bar or stat row.',
      },
      {
        heading: 'Ten landscapes',
        body: 'The old site flattened ten very different parks into one grid of identical tiles. Here each park gets its own panel, and its name sits under its own photograph.',
      },
      {
        heading: 'Real places',
        body: 'Uganda\'s boundary is drawn from OpenStreetMap data, with each park placed at its real position.',
      },
      {
        heading: 'Type that admits data',
        body: 'Fraunces for calm, Anton for poster panels, Public Sans for prose and IBM Plex Mono for every figure.',
      },
      {
        heading: 'Fast on 3G',
        body: 'The hero video is gated by screen width, connection and reduced motion, so a slow connection still gets a complete page.',
      },
      {
        heading: 'Honest gaps',
        body: 'Pages with nothing published on the live site stay marked as content pending, rather than filled with copy UWA never wrote.',
      },
      {
        heading: 'What I took from it',
        body: 'Depth can come from masking a real photograph instead of a drop shadow. Restraint everywhere else let the one bold idea land.',
      },
    ],
  },
]
