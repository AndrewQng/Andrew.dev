export type ZoneId = 'spawn' | 'blacksmith' | 'quests' | 'campfire';

export interface ZoneDef {
  id: ZoneId;
  index: number;
  label: string;
  shortLabel: string;
  mobileLabel: string;
  centerX: number;
  parkOffset: number;
  startX: number;
  endX: number;
  icon: string;
  subtitle: string;
}

export interface SkillSlot {
  id: string;
  name: string;
  category: string;
  tier: 'DIAMOND' | 'GOLD' | 'IRON';
  level: number;
  icon: string;
  detail: string;
}

export interface QuestProject {
  id: string;
  title: string;
  rank: 'FLAGSHIP' | 'SECONDARY' | 'GUILD';
  rankBadge: string;
  period: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  repoUrl: string;
  icon: string;
  bossPreview?: boolean;
}

export const WORLD_WIDTH = 6400;
export const TRAVELER_MIN_X = 640;
export const TRAVELER_MAX_X = 5760;

export const ZONES: ZoneDef[] = [
  {
    id: 'spawn',
    index: 1,
    label: 'Spawn Camp',
    shortLabel: '1. Spawn',
    mobileLabel: 'Spawn',
    centerX: 960,
    parkOffset: 0,
    startX: 0,
    endX: 1710,
    icon: './assets/colosseus/items/DiamondSword.png',
    subtitle: 'Press Move Left / Right to explore',
  },
  {
    id: 'blacksmith',
    index: 2,
    label: 'Blacksmith Forge',
    shortLabel: '2. Forge',
    mobileLabel: 'Forge',
    centerX: 2460,
    parkOffset: -95,
    startX: 1710,
    endX: 3210,
    icon: './assets/colosseus/env/Anvil.png',
    subtitle: 'Character Stats & Equipped Skills',
  },
  {
    id: 'quests',
    index: 3,
    label: 'Quest Board',
    shortLabel: '3. Quests',
    mobileLabel: 'Quests',
    centerX: 3960,
    parkOffset: -105,
    startX: 3210,
    endX: 4710,
    icon: './assets/colosseus/items/GoldCoin.png',
    subtitle: 'Colosseus Online, DynamicRust & Works',
  },
  {
    id: 'campfire',
    index: 4,
    label: 'Campfire',
    shortLabel: '4. Campfire',
    mobileLabel: 'Fire',
    centerX: 5460,
    parkOffset: -85,
    startX: 4710,
    endX: WORLD_WIDTH,
    icon: './assets/colosseus/items/GreatPotion.png',
    subtitle: 'Rest, Contact & Guild Links',
  },
];

export const PROFILE = {
  handle: 'Andrew',
  fullName: 'Nguyen Manh Quyen',
  title: 'Backend, Systems & Game Developer',
  guild: 'Hanoi University of Civil Engineering (HUCE)',
  major: 'Information Technology / Software Engineering',
  educationPeriod: '09/2023 - Present',
  location: 'Hoang Mai, Hanoi, Vietnam',
  level: 21,
  hp: 98,
  mp: 92,
  xp: 8600,
  xpMax: 10000,
  bio: 'Junior Software Engineering student building multiplayer pixel RPGs in Unity, ultra-low-overhead native Rust utilities, and scalable backend platforms with Spring Boot & .NET.',
  pillars: [
    'OOP & SOLID Principles',
    'Clean Architecture & DDD',
    'Modulith & MVC Systems',
    'AI & Agent Skills Workflow',
  ],
  contact: {
    email: 'nguyenquyenforwork@gmail.com',
    phone: '0962489069',
    github: 'https://github.com/AndrewQng',
    linkedin: 'https://www.linkedin.com/in/nguyenquyenwork/',
    cvUrl: './cv.pdf',
  },
  blacksmithLines: [
    'Hammering clean architecture into every blade — check Andrew’s stats above!',
    'That Diamond Sword on his shoulder? Forged in C#, Unity & late-night profiling.',
    'Click any skill slot in the armory to inspect his core engineering stack.',
  ],
};

export const SKILL_SLOTS: SkillSlot[] = [
  {
    id: 'csharp-unity',
    name: 'C# / .NET / Unity',
    category: 'Game & Backend',
    tier: 'DIAMOND',
    level: 92,
    icon: './assets/colosseus/items/DiamondSword.png',
    detail: '2D multiplayer RPG architecture, Unity C# gameplay systems, .NET web APIs & SOLID patterns.',
  },
  {
    id: 'java-spring',
    name: 'Java 17 / Spring Boot',
    category: 'Backend Core',
    tier: 'DIAMOND',
    level: 89,
    icon: './assets/colosseus/items/IronSword.png',
    detail: 'Monolith & Modulith backends with Spring Boot 3, JWT/OTP auth, OAuth2 social login & REST.',
  },
  {
    id: 'rust-native',
    name: 'Rust Native Systems',
    category: 'Systems',
    tier: 'DIAMOND',
    level: 86,
    icon: './assets/colosseus/items/ElixirOfWrath.png',
    detail: 'Cross-platform native desktop utilities engineered for 0% idle CPU and 240Hz-360Hz+ rendering.',
  },
  {
    id: 'react-ts',
    name: 'React / TypeScript',
    category: 'Frontend',
    tier: 'GOLD',
    level: 88,
    icon: './assets/colosseus/items/StormRing.png',
    detail: 'React 18/19, TypeScript, Tailwind CSS, Ant Design, interactive canvas & pixel UI craftsmanship.',
  },
  {
    id: 'data-arch',
    name: 'Clean Arch / DDD',
    category: 'Architecture',
    tier: 'GOLD',
    level: 85,
    icon: './assets/colosseus/items/ThornsAegis.png',
    detail: 'Domain-Driven Design, Clean Architecture, MVC, Singleton & Service Locator patterns.',
  },
  {
    id: 'db-node',
    name: 'MongoDB / Node / PHP',
    category: 'Data & Web',
    tier: 'IRON',
    level: 82,
    icon: './assets/colosseus/items/DiamondChestplate.png',
    detail: 'Flexible full-stack data modeling, API integration, and AI chatbot / agent-assisted workflows.',
  },
];

export const QUEST_PROJECTS: QuestProject[] = [
  {
    id: 'colosseus-online',
    title: 'Colosseus Online',
    rank: 'FLAGSHIP',
    rankBadge: 'FLAGSHIP · S-RANK',
    period: '2025 - 2026',
    tagline: '2D Pixel-Art Multiplayer Action RPG in Unity & C#',
    description:
      'Original multiplayer pixel-art RPG whose sprites, UI panels, bitmap font, and SFX power this entire website. Features modular dungeon & overworld scenes, custom boss rigs (SlimeKing, OrcLord, AncientGolem), smithing, and cursor-carry inventory.',
    highlights: [
      '2-way front/back facing & dynamic weapon sorting order',
      'CSV-driven localization & branching NPC dialogue system',
      'Hand-crafted Aseprite pixel art, boss rigs & multiplayer sync',
    ],
    tech: ['Unity', 'C#', 'Multiplayer', 'Aseprite', 'Clean Arch'],
    repoUrl: 'https://github.com/AndrewQng/Colosseus-Online',
    icon: './assets/colosseus/items/DiamondSword.png',
    bossPreview: true,
  },
  {
    id: 'dynamic-rust',
    title: 'DynamicRust',
    rank: 'SECONDARY',
    rankBadge: 'FEATURED · S-RANK',
    period: '2026',
    tagline: '100% Pure Native Rust Liquid Glass Dynamic Island',
    description:
      'Ultra-lightweight native Dynamic Island experience for Windows, macOS & Linux — featuring real-time Live Synced Lyrics, liquid glass compositing, 0% idle CPU utilization, and silky 240Hz-360Hz+ high-refresh rendering.',
    highlights: [
      '100% pure native Rust — zero Electron bloat, 0% idle CPU',
      'Live Synced Lyrics with smooth 240Hz-360Hz+ frame pacing',
      'Cross-platform liquid glass shell for Windows, macOS & Linux',
    ],
    tech: ['Rust', 'Native UI', '240Hz-360Hz+', 'Windows/macOS/Linux'],
    repoUrl: 'https://github.com/AndrewQng/DynamicRust',
    icon: './assets/colosseus/items/FrostCharm.png',
  },
  {
    id: 'andrew-sport',
    title: 'AndrewSport E-Commerce',
    rank: 'GUILD',
    rankBadge: 'QUEST · A-RANK',
    period: '02/2026 - 05/2026',
    tagline: 'Full-Stack Sports Store with AI Chatbot & Social Auth',
    description:
      'Full-stack Monolith e-commerce platform built with Java 17, Spring Boot 3, MongoDB, React 18 & Ant Design. Includes JWT + Google/Facebook login, Email OTP verification, and a Vietnamese AI shopping assistant.',
    highlights: [
      'JWT + Google/Facebook OAuth2 + Email OTP security flow',
      'Integrated Vietnamese AI Chatbot for product recommendations',
    ],
    tech: ['Java 17', 'Spring Boot 3', 'MongoDB', 'React 18', 'Ant Design'],
    repoUrl: 'https://github.com/AndrewQng/AndrewSport-Web-E-commerce',
    icon: './assets/colosseus/items/CopperSword.png',
  },
  {
    id: 'vindining',
    title: 'VinDining',
    rank: 'GUILD',
    rankBadge: 'QUEST · A-RANK',
    period: '2025 - 2026',
    tagline: 'Fine Dining Restaurant Management Platform in C# / .NET',
    description:
      'Structured C# / .NET hospitality and fine-dining web system built with clean domain boundaries, reservation management, and responsive service flows.',
    highlights: [
      'Clean layered C# / .NET architecture with domain models',
      'End-to-end dining reservation & menu management experience',
    ],
    tech: ['C#', '.NET', 'Clean Arch', 'SQL'],
    repoUrl: 'https://github.com/AndrewQng/VinDining',
    icon: './assets/colosseus/items/TitanGrip.png',
  },
];
