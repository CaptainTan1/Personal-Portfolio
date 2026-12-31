// ============================================================================
// MAP 2 — DEV LAB DISTRICT (Authentic FireRed Saffron / Silph Co. Tech Campus)
// West Wing: Currently In Development (DEV-01..03)
// Center & East Wing: Developed & Shipped Games/Systems (REL-01..03)
// Shared by BOTH Pokémon Quest World (Dev Lab) AND Tan's Quest Line Train Station!
// ============================================================================
window.DEV_PROJECTS = [
  // -------------------- WEST WING: CURRENTLY IN DEVELOPMENT --------------------
  {
    id: 'dev-ashbourne-manor',
    slot: 'DEV-01',
    mapId: 'dev-lab',
    featuredInTrain: true,
    status: 'in-development',
    statusLabel: 'In Development',
    category: 'Co-op Voice Horror Game',
    progress: 68,
    title: 'Ashbourne Manor',
    mapLabel: 'Ashbourne Manor • WIP',
    landmarkName: 'Saffron R&D Wing A — Horror Studio',
    badge: 'In Dev • 1–4P Horror',
    stack: ['Co-op Horror (1–4P)', 'Voice-Detection AI', 'Paper Puzzles', '1924 Victorian Mansion'],
    shortSummary:
      'Co-op voice horror game for 1–4 players in a cursed 1924 Victorian mansion stalked by the sound-hunting Symphony Widow.',
    description:
      'Ashbourne Manor is a co-op voice horror game for 1–4 players, set in a cursed 1924 Victorian mansion.\n\nGather your squad on a midnight sleeper train, pick a case from the dossier, then step into the manor. Hunt for keys, solve paper-puzzle minigames, and read your blueprint map to unlock the chained doors. All the while, the Symphony Widow stalks the halls—an eight-limbed, cello-ribcaged spider who hunts you by sound.',
    mediaType: 'video',
    mediaSrc: 'assets/dev/ashbourne-manor.mp4',
    posterSrc: 'assets/dev/ashbourne-manor-poster.jpg',
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    repoLabel: null,
    prefab: 'SAFFRON_LAB_GREEN',
    rect: { tx: 5, ty: 4, w: 4, h: 5 },
    door: { tx: 6, ty: 9 },
    dialogue:
      'Saffron R&D Wing A (DEV-01) — ASHBOURNE MANOR! Currently In Development: a 1–4 player co-op voice horror game set in a cursed 1924 Victorian mansion stalked by the Symphony Widow!'
  },
  {
    id: 'dev-dig-for-animals',
    slot: 'DEV-02',
    mapId: 'dev-lab',
    featuredInTrain: true,
    status: 'in-development',
    statusLabel: 'In Development',
    category: 'Roblox Adventure Game',
    progress: 74,
    title: 'Dig for Animals',
    mapLabel: 'Dig for Animals • WIP',
    landmarkName: 'Saffron R&D Wing B — Roblox Lab',
    badge: 'In Dev • Roblox',
    stack: ['Roblox Studio', 'Luau', '5 Biomes', '25 Voxel Pets', 'Guardian Chase'],
    shortSummary:
      'Roblox pet-collecting adventure across 5 biomes—dig mud piles, outrun giant biome Guardians, wash pets & upgrade shovels and treadmills.',
    description:
      "Dig for Animals is a Roblox pet-collecting adventure. A big earthquake has freed a world of voxel-style animals, and they're now buried in mud piles across five biomes: Clover Meadow, Prism Cavern, Coral Coast, Magma Ridge, and Frostpeak Glacier.\n\n• Dig: Equip a shovel and dig up mud piles. Each pile has HP, and the pet inside pops out when it breaks.\n• Steal & Escape: Grab the pet, then run it back to the safe plaza before the biome's giant Guardian catches you. Chase music plays until you're safe.\n• Wash & Adopt: Scrub the muddy pet clean at your Pet Washer, then place it in your pen to earn money every second.\n• Upgrade: Spend your money on 10 shovels, speed trails, pen upgrades, and treadmills to train Speed and outrun faster, meaner Guardians.\n• Collect: Find all 25 pets across all five biomes, in sizes from Tiny to Titanic.",
    mediaType: 'video',
    mediaSrc: 'assets/dev/dig-for-animals.mp4',
    posterSrc: 'assets/dev/dig-for-animals-poster.jpg',
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    repoLabel: null,
    prefab: 'SAFFRON_LAB_YELLOW',
    rect: { tx: 10, ty: 4, w: 5, h: 5 },
    door: { tx: 12, ty: 9 },
    dialogue:
      'Saffron R&D Wing B (DEV-02) — DIG FOR ANIMALS! Currently In Development on Roblox: dig mud piles, outrun giant biome Guardians, wash & adopt 25 voxel pets from Tiny to Titanic!'
  },
  {
    id: 'dev-wip-3',
    slot: 'DEV-03',
    mapId: 'dev-lab',
    featuredInTrain: false,
    status: 'in-development',
    statusLabel: 'In Development',
    category: 'R&D Sandbox Slot',
    progress: 25,
    title: 'Next Prototype Lab',
    mapLabel: 'DEV-03 • Sandbox',
    landmarkName: "Oak's Sandbox Lab",
    badge: 'Prototype Slot',
    stack: ['R&D', 'Game Mechanics', 'Upcoming Build'],
    shortSummary: 'Reserved R&D sandbox bay for Tan’s next experimental game or software prototype.',
    description:
      'Early R&D workshop slot for upcoming game prototypes and experimental web systems. Check out Ashbourne Manor (DEV-01) and Dig for Animals (DEV-02) for active builds with gameplay trailers!',
    mediaType: 'placeholder',
    mediaSrc: null,
    posterSrc: null,
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    repoLabel: null,
    prefab: 'CUSTOM_WORKSHOP',
    rect: { tx: 6, ty: 16, w: 6, h: 5 },
    door: { tx: 8, ty: 21 },
    dialogue:
      "Oak's Sandbox Lab (DEV-03)! Reserved workbench for upcoming game & app prototypes—meanwhile inspect Ashbourne Manor & Dig for Animals right north of here!"
  },

  // -------------------- CENTER & EAST WING: DEVELOPED & SHIPPED --------------------
  {
    id: 'dev-clinicdesk',
    slot: 'REL-03',
    mapId: 'dev-lab',
    featuredInTrain: true,
    status: 'developed',
    statusLabel: 'Developed',
    category: 'School Health & Analytics System',
    progress: 100,
    title: 'ClinicDesk',
    mapLabel: 'SILPH CO. • ClinicDesk',
    landmarkName: 'Silph Co. Tower — ClinicDesk HQ',
    badge: 'Silph Co. • Health AI',
    stack: ['Automated BMI', 'CSV / SF8 Import', 'Predictive Analytics', 'School Clinic DB'],
    shortSummary:
      'Student Nutritional Monitoring & Profiling System for school clinics with automated BMI computation, CSV/SF8 uploads & predictive health analytics.',
    description:
      'ClinicDesk: Student Nutritional Monitoring and Profiling System for School Clinics with Predictive Analytics is a web-based platform designed to automate BMI computation, centralize student health records, and support intelligent analysis of nutritional indicators.\n\nClassroom advisers can upload student health data through structured CSV files containing demographic and physical measurement information. Upon upload, the system automatically processes the data and generates BMI values before storing the records in the database.\n\nBy integrating automated data processing, SF8 screening workflows, clinic bay/inventory management, and predictive health analytics, ClinicDesk reduces manual workload, improves accuracy in nutritional monitoring, and supports data-driven health management in educational institutions.',
    mediaType: 'image',
    mediaSrc: 'assets/dev/clinicdesk.jpg',
    posterSrc: 'assets/dev/clinicdesk.jpg',
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    repoLabel: null,
    prefab: 'SILPH_TOWER',
    rect: { tx: 16, ty: 3, w: 9, h: 10 },
    door: { tx: 20, ty: 13 },
    dialogue:
      'Silph Co. Tower — CLINICDESK HQ! Tan\'s Student Nutritional Monitoring & Profiling System for school clinics featuring automated BMI computation, CSV/SF8 uploads, and predictive analytics!'
  },
  {
    id: 'dev-civix',
    slot: 'REL-02',
    mapId: 'dev-lab',
    featuredInTrain: true,
    status: 'developed',
    statusLabel: 'Developed',
    category: 'AI-Assisted Civic Platform',
    progress: 100,
    title: 'CIVIX',
    mapLabel: 'CIVIX • DONE',
    landmarkName: 'Civic Systems Hall — CIVIX',
    badge: 'Developed • Live',
    stack: ['Next.js', 'Supabase', 'AI Classification', 'Interactive Maps', 'Role-Based Auth'],
    shortSummary:
      'AI-Assisted City Infrastructure Issue Reporting & Resolution Tracking System built with Next.js and Supabase.',
    description:
      "CIVIX (AI-Assisted City Infrastructure Issue Reporting and Resolution Tracking System) is a web-based platform designed to make it easier for residents and city personnel to report, review, assign, and track infrastructure issues—such as damaged roads, street lighting, drainage, and public facilities—from submission through verified resolution.\n\n• Residents submit issues with written descriptions, locations, and photos, track live status updates, and view a public feed of resolved repairs without exposing personal details.\n• Administrators review incoming reports, verify details, manage user accounts and maintenance teams, monitor map views and analytics, and leverage AI-suggested category and priority classifications (with manual review fallback).\n• Maintenance Personnel view assigned tasks, update repair progress, and upload completion photos as supporting evidence.\n\nBuilt with Next.js and Supabase for web interface, storage, authentication, and role-based access control.",
    mediaType: 'image',
    mediaSrc: 'assets/dev/civix.jpg',
    posterSrc: 'assets/dev/civix.jpg',
    demoUrl: 'https://civix-beta.vercel.app/',
    demoLabel: 'Open Live CIVIX',
    repoUrl: 'https://github.com/misalchristian-wq/CIVIX',
    repoLabel: 'GitHub Repo',
    prefab: 'GYM',
    rect: { tx: 25, ty: 16, w: 7, h: 5 },
    door: { tx: 28, ty: 21 },
    dialogue:
      'Civic Systems Hall (REL-02) — CIVIX! Status: 100% Developed & Live! Next.js + Supabase AI-assisted city infrastructure reporting and resolution tracking platform!'
  },
  {
    id: 'dev-quest-town-engine',
    slot: 'REL-01',
    mapId: 'dev-lab',
    featuredInTrain: false,
    status: 'developed',
    statusLabel: 'Developed',
    category: 'Portfolio RPG Engine',
    progress: 100,
    title: "Tan's Quest Town (FireRed RPG)",
    mapLabel: 'Quest Town • LIVE',
    landmarkName: 'Release PokéMart Engine Kiosk',
    badge: 'Live Now',
    stack: ['HTML5 Canvas', 'FireRed Metatiles', 'Web Audio', 'Vanilla JS'],
    shortSummary: 'This authentic FireRed GBA metatile multi-map RPG portfolio engine!',
    description:
      'Built on authentic Pokémon FireRed 16×16 GBA metatile atlases with 4-frame animated water & flowers, official Pokémon overworld followers & Gen 3 64×64 battle portraits, authentic Pokémon SFX & Emerald area themes, A* tap-to-walk pathfinding, playable Snorlax Boss battle, and responsive Desktop & Mobile controls.',
    mediaType: 'image',
    mediaSrc: 'assets/world-select/pokemon-world.png',
    posterSrc: 'assets/world-select/pokemon-world.png',
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    repoLabel: null,
    prefab: 'POKEMART',
    rect: { tx: 27, ty: 5, w: 4, h: 4 },
    door: { tx: 29, ty: 9 },
    dialogue:
      'Release PokéMart Engine Kiosk (REL-01)! You are playing it right now—authentic FireRed metatiles, official Pokémon followers, and 60 FPS A* navigation!'
  }
];
