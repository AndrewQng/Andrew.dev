export type ZoneId = 'spawn' | 'blacksmith' | 'quests' | 'campfire';

export interface ZoneDef {
  id: ZoneId;
  index: number;
  label: string;
  shortLabel: string;
  centerX: number;
  parkOffset: number;
  revealRadius: number;
  startX: number;
  endX: number;
  icon: string;
}

export interface TorchPoint {
  id: number;
  x: number;
}

export interface SkillSlot {
  id: string;
  name: string;
  tier: 'DIAMOND' | 'GOLD' | 'IRON';
  level: number;
  icon: string;
  detail: string;
}

export interface QuestProject {
  id: string;
  title: string;
  rank: 'FLAGSHIP' | 'SECONDARY' | 'GUILD';
  badge: string;
  description: string;
  tech: string[];
  repoUrl: string;
  icon: string;
}

export const WORLD_WIDTH = 6400;
export const TRAVELER_MIN_X = 640;
export const TRAVELER_MAX_X = 5760;

export const ZONES: ZoneDef[] = [
  {
    id: 'spawn',
    index: 1,
    label: 'Spawn',
    shortLabel: 'Spawn',
    centerX: 960,
    parkOffset: 0,
    revealRadius: 340,
    startX: 0,
    endX: 1710,
    icon: './assets/colosseus/items/DiamondSword.png',
  },
  {
    id: 'blacksmith',
    index: 2,
    label: 'Blacksmith',
    shortLabel: 'Forge',
    centerX: 2460,
    parkOffset: -105,
    revealRadius: 340,
    startX: 1710,
    endX: 3210,
    icon: './assets/custom/side-anvil.png',
  },
  {
    id: 'quests',
    index: 3,
    label: 'Quest Board',
    shortLabel: 'Quests',
    centerX: 3960,
    parkOffset: -120,
    revealRadius: 340,
    startX: 3210,
    endX: 4710,
    icon: './assets/colosseus/items/GoldCoin.png',
  },
  {
    id: 'campfire',
    index: 4,
    label: 'Campfire',
    shortLabel: 'Campfire',
    centerX: 5460,
    parkOffset: -95,
    revealRadius: 340,
    startX: 4710,
    endX: WORLD_WIDTH,
    icon: './assets/colosseus/items/GreatPotion.png',
  },
];

// Torches start UNLIT (OFF) and ignite permanently as the Traveler walks near
export const WORLD_TORCHES: TorchPoint[] = [
  { id: 1, x: 760 },
  { id: 2, x: 1220 },
  { id: 3, x: 2150 },
  { id: 4, x: 2820 },
  { id: 5, x: 3680 },
  { id: 6, x: 4240 },
  { id: 7, x: 5160 },
];

export const PROFILE = {
  handle: 'Andrew',
  fullName: 'Nguyen Manh Quyen',
  title: 'Backend, Systems & Game Developer',
  guild: 'HUCE · Software Engineering (2023 - Now)',
  location: 'Hanoi, Vietnam',
  level: 21,
  hp: 98,
  pillars: ['SOLID & OOP', 'Clean Arch / DDD', 'Modulith', 'AI & Agent Skills'],
  contact: {
    email: 'nguyenquyenforwork@gmail.com',
    github: 'https://github.com/AndrewQng',
    linkedin: 'https://www.linkedin.com/in/nguyenquyenwork/',
    cvUrl: './cv.pdf',
  },
  blacksmithLines: [
    'Strike the anvil or inspect Andrew’s stats.',
    'Diamond blade forged in Unity & C#.',
  ],
};

export const SKILL_SLOTS: SkillSlot[] = [
  {
    id: 'csharp-unity',
    name: 'C# / Unity',
    tier: 'DIAMOND',
    level: 92,
    icon: './assets/colosseus/items/DiamondSword.png',
    detail: '2D multiplayer RPG systems, Unity C#, .NET APIs & SOLID.',
  },
  {
    id: 'java-spring',
    name: 'Java / Spring',
    tier: 'DIAMOND',
    level: 89,
    icon: './assets/colosseus/items/IronSword.png',
    detail: 'Spring Boot 3, JWT/OAuth2/OTP auth & Modulith backends.',
  },
  {
    id: 'rust-native',
    name: 'Rust Native',
    tier: 'DIAMOND',
    level: 86,
    icon: './assets/colosseus/items/ElixirOfWrath.png',
    detail: 'Zero-bloat native desktop apps, 0% idle CPU, 240-360Hz+.',
  },
  {
    id: 'react-ts',
    name: 'React / TS',
    tier: 'GOLD',
    level: 88,
    icon: './assets/colosseus/items/StormRing.png',
    detail: 'React, TypeScript, Tailwind, Ant Design & pixel UI.',
  },
  {
    id: 'data-arch',
    name: 'Clean / DDD',
    tier: 'GOLD',
    level: 85,
    icon: './assets/colosseus/items/ThornsAegis.png',
    detail: 'Clean Architecture, DDD, MVC & design patterns.',
  },
  {
    id: 'db-node',
    name: 'DB / Node',
    tier: 'IRON',
    level: 82,
    icon: './assets/colosseus/items/DiamondChestplate.png',
    detail: 'MongoDB, SQL, Node.js, PHP & AI chatbot integration.',
  },
];

export const QUEST_PROJECTS: QuestProject[] = [
  {
    id: 'colosseus-online',
    title: 'Colosseus Online',
    rank: 'FLAGSHIP',
    badge: 'S-RANK',
    description:
      '2D pixel-art multiplayer RPG in Unity & C# — boss rigs (SlimeKing, OrcLord), smithing & inventory.',
    tech: ['Unity', 'C#', 'Multiplayer', 'Aseprite'],
    repoUrl: 'https://github.com/AndrewQng/Colosseus-Online',
    icon: './assets/colosseus/items/DiamondSword.png',
  },
  {
    id: 'dynamic-rust',
    title: 'DynamicRust',
    rank: 'SECONDARY',
    badge: 'S-RANK',
    description:
      '100% Pure Native Rust Liquid Glass Dynamic Island for Win/macOS/Linux — Live Lyrics, 0% Idle CPU, 360Hz+.',
    tech: ['Rust', 'Native UI', '0% Idle CPU', '360Hz+'],
    repoUrl: 'https://github.com/AndrewQng/DynamicRust',
    icon: './assets/colosseus/items/FrostCharm.png',
  },
  {
    id: 'andrew-sport',
    title: 'AndrewSport Store',
    rank: 'GUILD',
    badge: 'A-RANK',
    description: 'Spring Boot 3 + MongoDB + React e-commerce with JWT, OTP & AI Chatbot.',
    tech: ['Java 17', 'Spring Boot', 'MongoDB', 'React'],
    repoUrl: 'https://github.com/AndrewQng/AndrewSport-Web-E-commerce',
    icon: './assets/colosseus/items/CopperSword.png',
  },
  {
    id: 'vindining',
    title: 'VinDining',
    rank: 'GUILD',
    badge: 'A-RANK',
    description: 'Fine dining restaurant & reservation platform built with C# / .NET.',
    tech: ['C#', '.NET', 'Clean Arch'],
    repoUrl: 'https://github.com/AndrewQng/VinDining',
    icon: './assets/colosseus/items/TitanGrip.png',
  },
];
