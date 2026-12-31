// ============================================================================
// MAP 2 — DEV LAB DISTRICT (Authentic FireRed Saffron / Silph Co. Tech Campus)
// West Wing: Currently In Development (DEV-01..03)
// Center & East Wing: Developed & Shipped Games/Systems (REL-01..03)
// Drop your real screenshots (mediaType: 'image'|'video', mediaSrc: '...') anytime!
// ============================================================================
window.DEV_PROJECTS = [
  // -------------------- WEST WING: CURRENTLY IN DEVELOPMENT --------------------
  {
    id: 'dev-wip-1',
    slot: 'DEV-01',
    mapId: 'dev-lab',
    status: 'in-development',
    statusLabel: 'In Development',
    category: 'Game Build',
    progress: 65,
    title: 'Upcoming Game Project #1',
    landmarkName: 'Saffron R&D Wing A',
    badge: 'WIP • 65%',
    stack: ['Roblox Studio', 'Luau', 'Game Systems'],
    shortSummary: 'Currently in active development — real screenshots & details coming soon!',
    description:
      'Active development bay for your upcoming game build. Send over your screenshots, gameplay clips, title, and feature breakdown whenever you are ready, and this showcase terminal will display them live.',
    mediaType: 'placeholder',
    mediaSrc: null,
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    prefab: 'SAFFRON_LAB_GREEN',
    rect: { tx: 5, ty: 4, w: 4, h: 5 },
    door: { tx: 6, ty: 9 },
    dialogue:
      'Saffron R&D Wing A (DEV-01)! Status: 65% In Development—ready for your upcoming game screenshots and description!'
  },
  {
    id: 'dev-wip-2',
    slot: 'DEV-02',
    mapId: 'dev-lab',
    status: 'in-development',
    statusLabel: 'In Development',
    category: 'System Build',
    progress: 45,
    title: 'Upcoming System Project #2',
    landmarkName: 'Saffron R&D Wing B',
    badge: 'WIP • 45%',
    stack: ['Full-Stack Web', 'Database', 'UI/UX'],
    shortSummary: 'Software system currently under construction — awaiting showcase media.',
    description:
      'Reserved engineering bay for a system you are actively designing and coding. Supports full project images, demo videos, tech stack badges, and live repository links as soon as you provide them.',
    mediaType: 'placeholder',
    mediaSrc: null,
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    prefab: 'SAFFRON_LAB_YELLOW',
    rect: { tx: 10, ty: 4, w: 5, h: 5 },
    door: { tx: 12, ty: 9 },
    dialogue:
      'Saffron R&D Wing B (DEV-02)! Status: 45% In Development—scientists are compiling your next custom system!'
  },
  {
    id: 'dev-wip-3',
    slot: 'DEV-03',
    mapId: 'dev-lab',
    status: 'in-development',
    statusLabel: 'In Development',
    category: 'Interactive Prototype',
    progress: 30,
    title: 'Upcoming Game / App #3',
    landmarkName: "Oak's Sandbox Lab",
    badge: 'WIP • 30%',
    stack: ['Scripting', 'Story Design', 'Mechanics'],
    shortSummary: 'Early-stage playable prototype in the Dev Lab sandbox.',
    description:
      'Early R&D workshop slot for your next experimental game or interactive application. Update this entry in data/dev-projects.js with your cover image, progress bar %, and devlog summary.',
    mediaType: 'placeholder',
    mediaSrc: null,
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    prefab: 'CUSTOM_WORKSHOP',
    rect: { tx: 6, ty: 16, w: 6, h: 5 },
    door: { tx: 8, ty: 21 },
    dialogue:
      "Oak's Sandbox Lab (DEV-03)! Status: 30% Early Prototype—blueprints are laid out on the workbench!"
  },

  // -------------------- CENTER & EAST WING: DEVELOPED & SHIPPED --------------------
  {
    id: 'dev-rel-1',
    slot: 'REL-01',
    mapId: 'dev-lab',
    status: 'developed',
    statusLabel: 'Developed',
    category: 'Released Game',
    progress: 100,
    title: 'Developed Game Showcase #1',
    landmarkName: 'Release PokéMart Kiosk',
    badge: 'Released',
    stack: ['Game Dev', 'Interactive World', 'Audio/SFX'],
    shortSummary: 'Completed game showcase kiosk — ready for your shipped build images & link!',
    description:
      'Shipped game showcase terminal in the East Wing. Drop in your real cover artwork, gameplay trailer, play link, and story notes to feature a finished game you built.',
    mediaType: 'placeholder',
    mediaSrc: null,
    demoUrl: null,
    demoLabel: 'Play Game',
    repoUrl: null,
    prefab: 'POKEMART',
    rect: { tx: 27, ty: 5, w: 4, h: 4 },
    door: { tx: 29, ty: 9 },
    dialogue:
      'Release PokéMart Kiosk (REL-01)! Status: 100% Developed & Shipped—ready to display your finished game build!'
  },
  {
    id: 'dev-rel-2',
    slot: 'REL-02',
    mapId: 'dev-lab',
    status: 'developed',
    statusLabel: 'Developed',
    category: 'Deployed System',
    progress: 100,
    title: 'Developed System Showcase #2',
    landmarkName: 'Championship Systems Gym',
    badge: 'Released',
    stack: ['Web / Desktop', 'CRUD', 'Architecture'],
    shortSummary: 'Completed software system showcase — ready for your UI screenshots & notes.',
    description:
      'Finished system hall for showcasing a deployed web app, desktop software, or management system. Supports high-res UI previews, tech tags, and direct live demo buttons.',
    mediaType: 'placeholder',
    mediaSrc: null,
    demoUrl: null,
    demoLabel: 'Open Live System',
    repoUrl: null,
    prefab: 'GYM',
    rect: { tx: 25, ty: 16, w: 7, h: 5 },
    door: { tx: 28, ty: 21 },
    dialogue:
      'Championship Systems Gym (REL-02)! Status: 100% Developed & Shipped—ready for your deployed system showcase!'
  },
  {
    id: 'dev-rel-3',
    slot: 'REL-03',
    mapId: 'dev-lab',
    status: 'developed',
    statusLabel: 'Developed',
    category: 'Portfolio Engine',
    progress: 100,
    title: "Tan's Quest Town (FireRed RPG)",
    landmarkName: 'Silph Co. Engine Tower',
    badge: 'Live Now',
    stack: ['HTML5 Canvas', 'FireRed Metatiles', 'Web Audio', 'Vanilla JS'],
    shortSummary: 'This authentic FireRed GBA metatile multi-map RPG portfolio engine!',
    description:
      'Built on authentic Pokémon FireRed 16×16 GBA metatile atlases with 4-frame animated water & flowers, official Pokémon overworld followers & Gen 3 64×64 battle portraits, authentic downloaded Pokémon SFX & Emerald area themes, A* tap-to-walk pathfinding, and responsive Desktop & Mobile controls.',
    mediaType: 'placeholder',
    mediaSrc: null,
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    prefab: 'SILPH_TOWER',
    rect: { tx: 16, ty: 3, w: 9, h: 10 },
    door: { tx: 20, ty: 13 },
    dialogue:
      'Silph Co. Engine Tower (REL-03)! You are playing it right now—authentic FireRed metatiles, official Pokémon followers, and 60 FPS A* navigation!'
  }
];
