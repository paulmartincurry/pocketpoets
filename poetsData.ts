// POCKET POETS — MASTER ROSTER, SEASONS, MOVES & DIALOGUE SPECIFICATION
// Types: Exactly 4 Seasons (SPRING, SUMMER, AUTUMN, WINTER)
// Cycle: Spring beats Winter. Winter beats Autumn. Autumn beats Summer. Summer beats Spring.

import { traitExtraReadings } from './poetTraits';
import { BATTLE_CONFIG } from './constants';
export { BATTLE_CONFIG };

export type SeasonType = 'SPRING' | 'SUMMER' | 'AUTUMN' | 'WINTER';
export type LiteraryAffinity = SeasonType; // Backward-compatibility alias

export type StatusEffectType =
  | 'NONE'
  | 'LOST_FOR_WORDS'
  | 'SLEEP'
  | 'BURN'
  | 'FREEZE'
  | 'CONFUSE'
  | 'FLINCH'
  | 'PARALYZE'
  | 'INSPIRED'
  | 'TRANQUILITY';

export type MoveEffectType =
  | 'HEAVY'
  | 'LIGHT'
  | 'HEAL'
  | 'BUFF'
  | 'DEBUFF'
  | 'STATUS';

export interface PoemMove {
  id: string;
  name: string;
  tag: string;
  poemTitle: string;
  effectType: MoveEffectType;
  damage?: number; // 40 for HEAVY, 10 for LIGHT
  healAmount?: number; // 30 for HEAL
  maxReadings: number; // 2 for HEAVY, 6 for LIGHT, 2 for HEAL, 1 for BUFF, 1 for DEBUFF, 2 for STATUS
  powerLabel: string;
  descriptionShort: string;
  stanzas: string[];
  progressiveStanzas?: string[][]; // Progressive sequential stanzas across repeated casts
  category?: 'PHYSICAL' | 'SPECIAL' | 'HEAL' | 'STATUS' | 'MASTERPIECE';
  affinity?: SeasonType;
  power?: number;
  inspCost?: number;
  inspGainOnHit?: number;
  accuracy?: number;
  critRate?: number;
}

export function getMoveCurrentStanza(move: PoemMove, castCount = 1): string[] {
  if (move.progressiveStanzas && move.progressiveStanzas.length > 0) {
    const idx = (Math.max(1, castCount) - 1) % move.progressiveStanzas.length;
    return move.progressiveStanzas[idx];
  }
  return move.stanzas || [];
}

export function getMoveStanzaIndex(move: PoemMove, castCount = 1): number {
  if (move.progressiveStanzas && move.progressiveStanzas.length > 0) {
    return (Math.max(1, castCount) - 1) % move.progressiveStanzas.length;
  }
  return 0;
}

export function getPoetShortName(fullName: string): string {
  if (!fullName) return '';
  const trimmed = fullName.trim();
  if (trimmed.toLowerCase().includes('sor juana')) return 'Sor Juana';
  if (trimmed.toLowerCase().includes('li bai')) return 'Li Bai';
  if (trimmed.toLowerCase().includes('mary oliver')) return 'Oliver';
  const parts = trimmed.split(/\s+/);
  return parts[parts.length - 1] || trimmed;
}

export interface PoetDialogue {
  intro: string;
  preFight: string;
  midFight: string;
  escaped: string;
  captured: string;
  lose: string;
}

export interface PoetData {
  id: string;
  name: string;
  title: string;
  lifespan: string;
  birthplace: string;
  movement: string;
  season: SeasonType;
  affinity: SeasonType; // alias
  tier: 1 | 2 | 3 | 4 | 5;
  chapter: 1 | 2 | 3 | 4 | 5;
  chapterName: string;
  locationDescription: string;
  worldCoords: { x: number; y: number };
  fightingStyle: string;
  tacticalAdvice: string;
  bio: string;
  /** Shown on the Anthology card. Empty for poets still in copyright: their own words are not quoted. */
  quote: string;
  dialogue: PoetDialogue;
  preBattleDialogue: string[];
  sourceNote: string;
  hp: number;
  atk: number;
  def: number;
  spd: number;
  defaultArenaId?: string;
  spriteAssetKey?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  portraitPalette: {
    skin: string;
    skinShadow: string;
    skinHighlight: string;
    hair: string;
    hairHighlight: string;
    hairShadow: string;
    clothing: string;
    clothingHighlight: string;
    clothingShadow: string;
    accent: string;
    hat?: string;
    accessory?: string;
  };
  moves: PoemMove[];
}

// Exactly 4 Seasons Config
export const SEASON_CONFIG: Record<
  SeasonType,
  {
    name: string;
    short: string;
    color: string;
    bg: string;
    badgeBg: string;
    border: string;
    symbol: string;
    beats: SeasonType;
    weakTo: SeasonType;
    paletteHue: string;
  }
> = {
  SPRING: {
    name: 'Spring',
    short: 'SPRING',
    color: '#10B981',
    bg: 'rgba(16, 185, 129, 0.12)',
    badgeBg: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    border: '#059669',
    symbol: '🌸',
    beats: 'WINTER',
    weakTo: 'SUMMER',
    paletteHue: 'rgba(16, 185, 129, 0.08)',
  },
  SUMMER: {
    name: 'Summer',
    short: 'SUMMER',
    color: '#EAB308',
    bg: 'rgba(234, 179, 8, 0.12)',
    badgeBg: 'bg-amber-50 text-amber-950 border-amber-300',
    border: '#CA8A04',
    symbol: '☀️',
    beats: 'SPRING',
    weakTo: 'AUTUMN',
    paletteHue: 'rgba(234, 179, 8, 0.08)',
  },
  AUTUMN: {
    name: 'Autumn',
    short: 'AUTUMN',
    color: '#D97706',
    bg: 'rgba(217, 119, 6, 0.12)',
    badgeBg: 'bg-orange-50 text-orange-950 border-orange-300',
    border: '#B45309',
    symbol: '🍂',
    beats: 'SUMMER',
    weakTo: 'WINTER',
    paletteHue: 'rgba(217, 119, 6, 0.08)',
  },
  WINTER: {
    name: 'Winter',
    short: 'WINTER',
    color: '#38BDF8',
    bg: 'rgba(56, 189, 248, 0.12)',
    badgeBg: 'bg-sky-50 text-sky-950 border-sky-300',
    border: '#0284C7',
    symbol: '❄️',
    beats: 'AUTUMN',
    weakTo: 'SPRING',
    paletteHue: 'rgba(56, 189, 248, 0.08)',
  },
};

export const AFFINITY_CONFIG = SEASON_CONFIG;

// Calculate seasonal type effectiveness:
// Spring beats Winter; Winter beats Autumn; Autumn beats Summer; Summer beats Spring.
export const calculateSeasonMultiplier = (
  attackerSeason: SeasonType,
  defenderSeason: SeasonType,
): number => {
  if (attackerSeason === defenderSeason) return BATTLE_CONFIG.seasonNeutralMultiplier;
  if (SEASON_CONFIG[attackerSeason].beats === defenderSeason) return BATTLE_CONFIG.seasonAdvantageMultiplier;
  if (SEASON_CONFIG[attackerSeason].weakTo === defenderSeason) return BATTLE_CONFIG.seasonDisadvantageMultiplier;
  return BATTLE_CONFIG.seasonNeutralMultiplier;
};

export const calculateAffinityMultiplier = calculateSeasonMultiplier;

// HOW MANY POETS STAND IN A DUEL: a lead and a second. Everyone else waits in the Anthology.
// (Until this rule, every recruited poet stepped in when one fell, so by the Summit it was
// nineteen against one and no duel after the first could be lost. See tools/balance.)
export const LINEUP_SIZE = 2;

// TIER SCALING. Higher tiers have bigger HP pools (100 / 120 / 140 / 160 / 200). Left
// alone, that made a Winter duel 60% longer than a Spring one and a Summit duel twice
// as long. Two small factors fix the length without flattening the mountain:
//   - a bigger poet takes proportionally more (half of the extra HP is cancelled)
//   - a higher-tier poet hits a little harder (a quarter of the tier difference)
// Two poets of the same tier now trade about 3.1 to 3.4 heavy verses at every tier,
// and a starter still cannot walk through a Summit poet.
export const TIER_DEFENDER_WEIGHT = 0.5;
export const TIER_ATTACKER_WEIGHT = 0.25;
export const calculateTierMultiplier = (attackerMaxHp: number, defenderMaxHp: number): number => {
  const base = BATTLE_CONFIG.healthByRegion.SPRING;
  const d = 1 + Math.max(0, defenderMaxHp / base - 1) * TIER_DEFENDER_WEIGHT;
  const a = 1 + Math.max(0, attackerMaxHp / base - 1) * TIER_ATTACKER_WEIGHT;
  return d * a;
};

export interface ChapterGateSpec {
  chapter: 1 | 2 | 3 | 4 | 5;
  season: SeasonType;
  name: string;
  subtitle: string;
  badge: string;
  paletteColor: string;
  poetIds: string[];
  unlockRequirement: string;
  description: string;
}

export const CHAPTER_GATES: ChapterGateSpec[] = [
  {
    chapter: 1,
    season: 'SPRING',
    name: 'Chapter I: Spring',
    subtitle: 'Green Realm (4 Poets: Oliver, Hughes, Whitman, Rumi)',
    badge: 'SPRING',
    paletteColor: '#10B981',
    poetIds: ['MARY_OLIVER', 'HUGHES', 'WHITMAN', 'RUMI'],
    unlockRequirement: 'Unlocked from Start',
    description: 'Encounter Mary Oliver, Langston Hughes, Walt Whitman, and Rumi across the verdant spring commons.',
  },
  {
    chapter: 2,
    season: 'SUMMER',
    name: 'Chapter II: Summer',
    subtitle: 'Gold Realm (4 Poets: Neruda, Lorca, Angelou, Blake)',
    badge: 'SUMMER',
    paletteColor: '#EAB308',
    poetIds: ['NERUDA', 'LORCA', 'ANGELOU', 'BLAKE'],
    unlockRequirement: 'Requires Spring’s keeper and one other Spring poet',
    description: 'Duel Pablo Neruda, Federico García Lorca, Maya Angelou, and William Blake under golden sunlight.',
  },
  {
    chapter: 3,
    season: 'AUTUMN',
    name: 'Chapter III: Autumn',
    subtitle: 'Rust Realm (4 Poets: Basho, Li Bai, Sor Juana, Bukowski)',
    badge: 'AUTUMN',
    paletteColor: '#D97706',
    poetIds: ['BASHO', 'LI_BAI', 'SOR_JUANA', 'BUKOWSKI'],
    unlockRequirement: 'Requires Summer’s keeper and one other Summer poet',
    description: 'Traverse amber foliage with Matsuo Bashō, Li Bai, Sor Juana Inés de la Cruz, and Charles Bukowski.',
  },
  {
    chapter: 4,
    season: 'WINTER',
    name: 'Chapter IV: Winter',
    subtitle: 'White-Blue Realm (4 Poets: Frost, Dickinson, Poe, Plath)',
    badge: 'WINTER',
    paletteColor: '#38BDF8',
    poetIds: ['FROST', 'DICKINSON', 'POE', 'PLATH'],
    unlockRequirement: 'Requires Autumn’s keeper and one other Autumn poet',
    description: 'Venture through winter frosts with Robert Frost, Emily Dickinson, Edgar Allan Poe, and Sylvia Plath.',
  },
  {
    chapter: 5,
    season: 'SPRING', // Apex mixed seasons
    name: 'Chapter V: The Gauntlet',
    subtitle: 'Parnassus Citadel & Summit (Sappho -> Shakespeare -> Keats -> Dante)',
    badge: 'THE GAUNTLET',
    paletteColor: '#A855F7',
    poetIds: ['SAPPHO', 'SHAKESPEARE', 'KEATS', 'DANTE'],
    unlockRequirement: 'Requires all four seasons finished (each keeper and one other)',
    description: 'The supreme gauntlet in exact order: Sappho (Spring), Shakespeare (Summer), Keats (Autumn in his rented room), and Dante (Winter at the Summit).',
  },
];

export interface PoetArenaStage {
  id: string;
  name: string;
  poetId: string;
  poetName: string;
  subtitle: string;
  bgAssetKey: string;
  themeColor: string;
  accentColor: string;
  description: string;
  stageTrait: string;
  quoteSnippet: string;
  particleType: string;
}

export const POET_ARENAS: PoetArenaStage[] = [
  {
    id: 'GOTHIC_RAVEN_STUDY',
    name: 'The Gothic Raven Study',
    poetId: 'POE',
    poetName: 'Edgar Allan Poe',
    subtitle: 'Chamber of Midnight Dreary',
    bgAssetKey: 'bg_poe_study',
    themeColor: '#701a75',
    accentColor: '#e11d48',
    description: 'A shadowy Victorian study illuminated by candlelight and the ominous gaze of the Raven.',
    stageTrait: 'Winter Chill: Winter season moves deal +15% resonance.',
    quoteSnippet: '“Once upon a midnight dreary, while I pondered, weak and weary...”',
    particleType: 'gothic_embers',
  },
  {
    id: 'MISTY_BAMBOO_GROVE',
    name: 'The Misty Bamboo Grove',
    poetId: 'BASHO',
    poetName: 'Matsuo Bashō',
    subtitle: 'Quiet Way of Narrow Roads',
    bgAssetKey: 'bg_basho_grove',
    themeColor: '#0d9488',
    accentColor: '#10b981',
    description: 'A serene bamboo sanctuary with ancient stone lanterns and the still ripples of the historic pond.',
    stageTrait: 'Autumn Stillness: Recover +5 extra Inspiration on hit.',
    quoteSnippet: '“The old pond — / A frog leaps in, / The sound of water.”',
    particleType: 'bamboo_leaves',
  },
  {
    id: 'GLOBE_THEATRE_STAGE',
    name: 'The Globe Theatre Stage',
    poetId: 'SHAKESPEARE',
    poetName: 'William Shakespeare',
    subtitle: 'The Wooden O of London',
    bgAssetKey: 'bg_shakespeare_globe',
    themeColor: '#ca8a04',
    accentColor: '#f59e0b',
    description: 'The legendary Elizabethan thrust stage under torchlight with soaring dramatic acoustics.',
    stageTrait: 'Summer Soliloquy: Summer season moves deal +10 bonus impact.',
    quoteSnippet: '“All the world’s a stage, and all the men and women merely players.”',
    particleType: 'theatre_sparkles',
  },
  {
    id: 'AMHERST_SUNLIT_SOLARIUM',
    name: 'The Amherst Sunlit Solarium',
    poetId: 'DICKINSON',
    poetName: 'Emily Dickinson',
    subtitle: 'The White Parlor of Slant Light',
    bgAssetKey: 'bg_dickinson_solarium',
    themeColor: '#0284c7',
    accentColor: '#fbbf24',
    description: 'A quiet 19th-century parlor bathed in slant winter afternoon illumination.',
    stageTrait: 'Slant Light: Healing stanzas recover +5 additional vitality.',
    quoteSnippet: '“There’s a certain slant of light, / On winter afternoons...”',
    particleType: 'sunlight_petals',
  },
  {
    id: 'SNOWY_WOODS_AT_DUSK',
    name: 'The Snowy Woods at Dusk',
    poetId: 'FROST',
    poetName: 'Robert Frost',
    subtitle: 'Promises to Keep in Twilight',
    bgAssetKey: 'bg_frost_woods',
    themeColor: '#1e3a5f',
    accentColor: '#60a5fa',
    description: 'A quiet New England pine forest shrouded in gentle dusk snowfall.',
    stageTrait: 'Winter Solitude: Defensive moves boost DEF stage by +1.',
    quoteSnippet: '“The woods are lovely, dark and deep, / But I have promises to keep...”',
    particleType: 'alpine_snow',
  },
  {
    id: 'PERSIAN_MOSAIC_COURTYARD',
    name: 'The Persian Mosaic Courtyard',
    poetId: 'RUMI',
    poetName: 'Rumi',
    subtitle: 'Sanctuary of the Mystic Rose',
    bgAssetKey: 'bg_rumi_courtyard',
    themeColor: '#d97706',
    accentColor: '#10b981',
    description: 'An exquisite turquoise tiled courtyard surrounded by cypress trees and fountain starlight.',
    stageTrait: 'Spring Renewal: Inspiration generation increased by +10.',
    quoteSnippet: '“Hearken to the reed-flute, how it complains, / Lamenting its banishment from its home.”',
    particleType: 'mosaic_stars',
  },
  {
    id: 'MID_CENTURY_RAIN_STUDY',
    name: 'The Mid-Century Rain-Slicked Study',
    poetId: 'PLATH',
    poetName: 'Sylvia Plath',
    subtitle: 'Glass & Electric Solitude',
    bgAssetKey: 'bg_plath_study',
    themeColor: '#dc2626',
    accentColor: '#f43f5e',
    description: 'A moody modernist study with cold rain cascading down tall glass panes.',
    stageTrait: 'Fierce Cadence: Strike verses ignore 25% of opponent DEF.',
    quoteSnippet: '“Watch the ash. It is not finished.”',
    particleType: 'rain_droplets',
  },
  {
    id: 'GOLDEN_RISING_SUN_SANCTUARY',
    name: 'The Golden Rising Sun Sanctuary',
    poetId: 'ANGELOU',
    poetName: 'Maya Angelou',
    subtitle: 'Dawn Terrace of Unbroken Resilience',
    bgAssetKey: 'bg_angelou_sanctuary',
    themeColor: '#b45309',
    accentColor: '#fbbf24',
    description: 'A radiant open-air terrace overlooking a golden sunrise and flying bird silhouette.',
    stageTrait: 'Unbroken Spirit: Surviving a major hit grants +15 Inspiration.',
    quoteSnippet: '“I carry what my people carried.”',
    particleType: 'golden_feathers',
  },
];

export const getArenaById = (id: string): PoetArenaStage => {
  return POET_ARENAS.find((a) => a.id === id) || POET_ARENAS[0];
};

export const getArenaForPoet = (poetId: string): PoetArenaStage => {
  const matching = POET_ARENAS.find((a) => a.poetId === poetId);
  if (matching) return matching;
  if (['DICKINSON', 'WHITMAN'].includes(poetId)) return getArenaById('AMHERST_SUNLIT_SOLARIUM');
  if (['POE'].includes(poetId)) return getArenaById('GOTHIC_RAVEN_STUDY');
  if (['BASHO', 'LI_BAI', 'MARY_OLIVER'].includes(poetId)) return getArenaById('MISTY_BAMBOO_GROVE');
  if (['SHAKESPEARE', 'DANTE'].includes(poetId)) return getArenaById('GLOBE_THEATRE_STAGE');
  if (['FROST', 'KEATS'].includes(poetId)) return getArenaById('SNOWY_WOODS_AT_DUSK');
  if (['PLATH', 'BUKOWSKI', 'BAUDELAIRE', 'baudelaire'].includes(poetId)) return getArenaById('MID_CENTURY_RAIN_STUDY');
  if (['ANGELOU', 'HUGHES', 'SOR_JUANA'].includes(poetId)) return getArenaById('GOLDEN_RISING_SUN_SANCTUARY');
  return getArenaById('PERSIAN_MOSAIC_COURTYARD');
};

// ============================================================================
// THE 20 AUTHORITATIVE POETS (STANDARDIZED TEMPLATE)
// Fixed Max HP:
// Spring (100): Oliver, Hughes, Whitman, Rumi
// Summer (120): Neruda, Lorca, Angelou, Blake
// Autumn (140): Basho, Li Bai, Sor Juana, Bukowski
// Winter (160): Frost, Dickinson, Poe, Plath
// Summit (200): Sappho, Shakespeare, Keats, Dante
// ============================================================================

export const ALL_POETS: PoetData[] = [
  // ==========================================================================
  // CHAPTER I: SPRING (100 HP)
  // 1. Mary Oliver, 2. Langston Hughes, 3. Walt Whitman, 4. Rumi
  // ==========================================================================

  // 1. Mary Oliver (Spring) - 100 HP
  {
    id: 'MARY_OLIVER',
    name: 'Mary Oliver',
    title: 'The Poet of Wild Geese',
    lifespan: '1935–2019',
    birthplace: 'Maple Heights, Ohio',
    movement: 'Nature Devotion',
    season: 'SPRING',
    affinity: 'SPRING',
    tier: 1,
    chapter: 1,
    chapterName: 'Chapter I: Spring',
    locationDescription: 'Oliver’s Island in River X:53, Y:19 (with wild geese and dog)',
    worldCoords: { x: 53, y: 19 },
    fightingStyle: 'Gentle Reverence & Wild Geese Awakening',
    tacticalAdvice: 'Sustains HP with The Pond at Dawn and strikes with Geese Overhead.',
    defaultArenaId: 'AMHERST_SUNLIT_SOLARIUM',
    bio: 'Pulitzer Prize winner who walked the ponds and dunes of Provincetown, celebrating flora, fauna, and the gift of living with attentive awe.',
    quote: '',
    dialogue: {
      intro: "Morning. I've been out since first light. The geese are on the water.",
      preFight: "All right. But quietly. There's a heron just there.",
      midFight: "Wait. Did you see that? Go on.",
      escaped: "I'm going back out. The light is changing.",
      captured: "That was honest. Let me get my boots.",
      lose: "That was honest. Let me get my boots.",
    },
    preBattleDialogue: ["All right. But quietly. There's a heron just there.", "Wait. Did you see that?"],
    sourceNote: 'Her poems are in copyright; the duel lines are written in her voice, not quoted.',
    hp: BATTLE_CONFIG.healthByRegion.SPRING,
    atk: 48,
    def: 54,
    spd: 52,
    spriteAssetKey: 'poet_mary_oliver',
    primaryColor: '#059669',
    secondaryColor: '#34d399',
    accentColor: '#fbbf24',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#b45309',
      skinHighlight: '#ffedd5',
      hair: '#94a3b8',
      hairHighlight: '#cbd5e1',
      hairShadow: '#64748b',
      clothing: '#065f46',
      clothingHighlight: '#047857',
      clothingShadow: '#022c22',
      accent: '#34d399',
    },
    moves: [
      {
        id: 'WILD_GEESE',
        name: "Geese Overhead",
        tag: 'HEAVY',
        poemTitle: "Geese Overhead",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Look up. The geese are going over,", "and they have not asked anyone's permission."],
        progressiveStanzas: [["Look up. The geese are going over,", "and they have not asked anyone's permission."], ["Whatever you carried here this morning,", "set it down in the wet grass a minute."], ["They are loud, and they are going home,", "and the whole sky is the road."], ["You are one of the things this morning holds.", "Stand up and be counted."]],
        affinity: 'SPRING',
      },
      {
        id: 'THE_SUMMER_DAY',
        name: "Grasshopper",
        tag: 'LIGHT',
        poemTitle: "Grasshopper",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["Here is a grasshopper on my sleeve,", "green as a leaf that learned to jump."],
        progressiveStanzas: [["Here is a grasshopper on my sleeve,", "green as a leaf that learned to jump."], ["She works her jaw and looks at me", "with a face like a small machine of patience."], ["I have been sitting in this field since nine.", "Nobody paid me. Nobody needed to."], ["So tell me what you are doing with your hours.", "Tell me before the light goes."]],
        affinity: 'SPRING',
      },
      {
        id: 'SOFT_ANIMAL',
        name: "The Pond at Dawn",
        tag: 'HEAL',
        poemTitle: "The Pond at Dawn",
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: ["Lie down by the water. It is allowed.", "The heron has been doing it all morning."],
        progressiveStanzas: [["Lie down by the water. It is allowed.", "The heron has been doing it all morning."], ["Your feet know the way back to the pond.", "Let them take you."], ["The rain comes over the reeds on small silver feet", "and asks nothing of you."], ["Breathe. The pond does.", "Everything here goes on without your help."]],
        affinity: 'SPRING',
      },
      {
        id: 'WHITE_PINE',
        name: 'White Pine',
        tag: 'STATUS',
        poemTitle: 'White Pine',
        effectType: 'STATUS',
        maxReadings: BATTLE_CONFIG.statusReadings,
        powerLabel: 'STATUS',
        descriptionShort: 'STATUS: Lost for words — target skips turn (2 readings).',
        stanzas: [
          'The pine trees say: you have lingered long enough.',
          'The needles absorb the quiet wind.',
        ],
        progressiveStanzas: [
          ['The pine trees say: you have lingered long enough.', 'The needles absorb the quiet wind.'],
          ['The sun pours down into the green crowns,', 'a golden wash across the bark.'],
          ['Step into the quiet shade of the hemlocks and pines,', 'where the needle-strewn floor forgets all haste.'],
          ['Listen: you are not separate from this peace.', 'Here in the woods, your heart finds its home.'],
        ],
        affinity: 'SPRING',
      },
    ],
  },

  // Mahmoud Darwish (Spring) - 100 HP (The Harbor Reading Alcove Duelist)
  {
    id: 'DARWISH',
    name: 'Mahmoud Darwish',
    title: 'Poet of Olive and Exile',
    lifespan: '1941–2008',
    birthplace: 'al-Birwa, Palestine',
    movement: 'Lyric Resistance / Exile',
    season: 'SPRING',
    affinity: 'SPRING',
    tier: 1,
    chapter: 1,
    chapterName: 'Chapter I: Spring',
    locationDescription: 'Canto I: Shaded Reading Alcove in Eastern Meadow (X:21, Y:13)',
    worldCoords: { x: 21, y: 13 },
    fightingStyle: 'Lyric Longing & Unconquered Memory',
    tacticalAdvice: 'A gentle master of Spring affinity. Strikes with What the Earth Keeps and sustains with Bread for the Doves.',
    defaultArenaId: 'PERSIAN_MOSAIC_COURTYARD',
    bio: 'National poet of Palestine whose lyrical verses intertwined love, exile, memory, and the enduring fragrance of home and olive groves.',
    quote: '',
    dialogue: {
      intro: "Salaam. Sit, the bench is in the shade.",
      preFight: "Then let us speak, you and I. Gently. The trees are listening.",
      midFight: "Again. Say it as if someone were waiting for it.",
      escaped: "Go in peace.",
      captured: "You speak like one who has somewhere to return to. I will walk with you.",
      lose: "You speak like one who has somewhere to return to. I will walk with you.",
    },
    preBattleDialogue: ["Then let us speak, you and I.", "Gently. The trees are listening."],
    sourceNote: 'His poems and their translations are in copyright; the duel lines are written in his voice, not quoted.',
    hp: BATTLE_CONFIG.healthByRegion.SPRING,
    atk: 52,
    def: 50,
    spd: 52,
    spriteAssetKey: 'poet_mahmoud_darwish',
    primaryColor: '#059669',
    secondaryColor: '#34d399',
    accentColor: '#ca8a04',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#c2410c',
      skinHighlight: '#ffedd5',
      hair: '#0f172a',
      hairHighlight: '#1e293b',
      hairShadow: '#020617',
      clothing: '#1e293b',
      clothingHighlight: '#334155',
      clothingShadow: '#0f172a',
      accent: '#991b1b',
    },
    moves: [
      {
        id: 'ON_THIS_EARTH',
        name: "What the Earth Keeps",
        tag: 'HEAVY',
        poemTitle: "What the Earth Keeps",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["The bread my mother set out at dawn", "is still warm in a country I cannot enter."],
        progressiveStanzas: [["The bread my mother set out at dawn", "is still warm in a country I cannot enter."], ["I count what is left: a key, a song,", "the smell of thyme on a stranger's hands."], ["They took the hill. They did not take", "the hour when the light lies down on it."], ["Write that we were here,", "and the olive trees will sign it."]],
        affinity: 'SPRING',
      },
      {
        id: 'THINK_OF_OTHERS',
        name: "Bread for the Doves",
        tag: 'HEAL',
        poemTitle: "Bread for the Doves",
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: ["Before you eat, leave a little bread", "for the doves on the sill."],
        progressiveStanzas: [["Before you eat, leave a little bread", "for the doves on the sill."], ["When you lock your door at night,", "remember the ones who sleep in canvas."], ["When you count the stars, count also", "the ones who see them through a roof of holes."], ["And when you have thought of everyone,", "light a lamp for yourself. You are someone too."]],
        affinity: 'SPRING',
      },
      {
        id: 'IDENTITY_CARD',
        name: "Name and Village",
        tag: 'BUFF',
        poemTitle: "Name and Village",
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: ["Take down my name.", "Take down my father's, and the village under it."],
        progressiveStanzas: [["Take down my name.", "Take down my father's, and the village under it."], ["My hands are cracked from stone and harvest.", "Write that down too."], ["The well in our yard is older than your flag.", "Ask the water. It remembers."], ["I am not angry at the sky.", "But I will not be hungry quietly."]],
        affinity: 'SPRING',
      },
      {
        id: 'RITA_AND_RIFLE',
        name: "Between Us",
        tag: 'LIGHT',
        poemTitle: "Between Us",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["Between your eyes and mine", "there is a soldier's afternoon."],
        progressiveStanzas: [["Between your eyes and mine", "there is a soldier's afternoon."], ["I keep your name in my mouth like a seed", "I am not allowed to plant."], ["We were two cups of coffee on one table.", "Then the checkpoint came between them."], ["Honey in your eyes, iron in the street.", "I chose the honey. I am still choosing."]],
        affinity: 'SPRING',
      },
    ],
  },

  // 2. Langston Hughes (Spring) - 100 HP
  {
    id: 'HUGHES',
    name: 'Langston Hughes',
    title: 'Poet Laureate of Harlem',
    lifespan: '1901–1967',
    birthplace: 'Joplin, Missouri',
    movement: 'Harlem Renaissance',
    season: 'SPRING',
    affinity: 'SPRING',
    tier: 1,
    chapter: 1,
    chapterName: 'Chapter I: Spring',
    locationDescription: 'Northeast Corner of Town Square X:36, Y:19',
    worldCoords: { x: 36, y: 19 },
    fightingStyle: 'Blues Syncopation & Dynamic Resilience',
    tacticalAdvice: 'Strengthens with Deep Rivers and strikes with Crystal Stair.',
    defaultArenaId: 'GOLDEN_RISING_SUN_SANCTUARY',
    bio: 'Leader of the Harlem Renaissance who gave voice to Black American life with syncopated blues and jazz cadences.',
    quote: 'Hold fast to dreams / For if dreams die / Life is a broken-winged bird / That cannot fly.',
    dialogue: {
      intro: "Hey now. I'm on in a minute, stick around.",
      preFight: "I'm on after this number. Come on up, we'll do it right here.",
      midFight: "There it is. Now you're swinging. Stay with me.",
      escaped: 'Hold fast to dreams.',
      captured: "You held on to it. Put my notebook in your bag, friend.",
      lose: "You held on to it. Put my notebook in your bag, friend.",
    },
    preBattleDialogue: ["“My soul has grown deep like the rivers.”", "“Hold fast to dreams.”"],
    sourceNote: 'Quotes “The Negro Speaks of Rivers” (1921), “Mother to Son” (1922), “Dreams” (1923) and “I, Too” (1926).',
    hp: BATTLE_CONFIG.healthByRegion.SPRING,
    atk: 54,
    def: 48,
    spd: 56,
    spriteAssetKey: 'poet_langston_hughes',
    primaryColor: '#ea580c',
    secondaryColor: '#fb923c',
    accentColor: '#facc15',
    portraitPalette: {
      skin: '#92400e',
      skinShadow: '#451a03',
      skinHighlight: '#b45309',
      hair: '#171717',
      hairHighlight: '#262626',
      hairShadow: '#0a0a0a',
      clothing: '#7c2d12',
      clothingHighlight: '#9a3412',
      clothingShadow: '#431407',
      accent: '#fb923c',
      hat: '#451a03',
    },
    moves: [
      {
        id: 'DREAM_DEFERRED',
        name: "Crystal Stair",
        tag: 'HEAVY',
        poemTitle: "Mother to Son",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Well, son, I'll tell you:", "Life for me ain't been no crystal stair."],
        progressiveStanzas: [["Well, son, I'll tell you:", "Life for me ain't been no crystal stair."], ["It's had tacks in it, and splinters,", "And boards torn up, and places with no carpet on the floor— Bare."], ["But all the time I'se been a-climbin' on,", "And reachin' landin's, and turnin' corners,"], ["So boy, don't you turn back.", "For I'se still goin', honey, I'se still climbin', And life for me ain't been no crystal stair."]],
        affinity: 'SPRING',
      },
      {
        id: 'DEEP_RIVERS',
        name: 'Deep Rivers',
        tag: 'LIGHT',
        poemTitle: 'The Negro Speaks of Rivers',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          'I’ve known rivers:',
          'I’ve known rivers ancient as the world.',
          'My soul has grown deep like the rivers.',
        ],
        progressiveStanzas: [
          ['I’ve known rivers:', 'I’ve known rivers ancient as the world and older than the flow of human blood.'],
          ['I bathed in the Euphrates when dawns were young.', 'I built my hut near the Congo and it lulled me to sleep.'],
          ['I looked upon the Nile and raised the pyramids above it.', 'I heard the singing of the Mississippi when Abe Lincoln went down to New Orleans.'],
          ['I’ve known rivers; ancient, dusky rivers.', 'My soul has grown deep like the rivers.'],
        ],
        affinity: 'SPRING',
      },
      {
        id: 'HOLD_FAST',
        name: 'Hold Fast',
        tag: 'BUFF',
        poemTitle: 'Dreams',
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: ["Hold fast to dreams", "For if dreams die, life is a broken-winged bird that cannot fly."],
        progressiveStanzas: [["Hold fast to dreams", "For if dreams die, life is a broken-winged bird that cannot fly."], ["Hold fast to dreams", "For when dreams go, life is a barren field frozen with snow."], ["Hold fast to dreams", "For if dreams die"], ["Life is a barren field", "Frozen with snow."]],
        affinity: 'SPRING',
      },
      {
        id: 'I_TOO',
        name: 'I, Too',
        tag: 'HEAL',
        poemTitle: 'I, Too',
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: [
          'I, too, sing America.',
          'I am the darker brother.',
          'Tomorrow, I’ll be at the table.',
        ],
        progressiveStanzas: [
          ['I, too, sing America.', 'I am the darker brother. They send me to eat in the kitchen.'],
          ['But I laugh, and eat well,', 'and grow strong. Tomorrow, I’ll be at the table.'],
          ['When company comes,', 'nobody’ll dare say to me, “Eat in the kitchen,” then.'],
          ['Besides, they’ll see how beautiful I am and be ashamed—', 'I, too, am America.'],
        ],
        affinity: 'SPRING',
      },
    ],
  },

  // 3. Walt Whitman (Spring) - 100 HP
  {
    id: 'WHITMAN',
    name: 'Walt Whitman',
    title: 'The Good Gray Bard',
    lifespan: '1819–1892',
    birthplace: 'West Hills, New York',
    movement: 'Transcendental / Free Verse',
    season: 'SPRING',
    affinity: 'SPRING',
    tier: 1,
    chapter: 1,
    chapterName: 'Chapter I: Spring',
    locationDescription: 'Meadow X:46, Y:20',
    worldCoords: { x: 46, y: 20 },
    fightingStyle: 'Cosmic Vitality & Unbound Free Verse',
    tacticalAdvice: 'Possesses large HP. Powers up with Multitudes and strikes with Barbaric Yawp.',
    defaultArenaId: 'AMHERST_SUNLIT_SOLARIUM',
    bio: 'Father of American free verse who celebrated democracy, nature, and the cosmic harmony of humanity.',
    quote: 'I celebrate myself, and sing myself, and what I assume you shall assume.',
    dialogue: {
      intro: 'I celebrate myself, and sing myself.',
      preFight: 'I sound my barbaric yawp over the roofs of the world!',
      midFight: 'I contain multitudes! Do I contradict myself?',
      escaped: 'I stop somewhere waiting for you down the road.',
      captured: 'For every atom belonging to me as good belongs to you.',
      lose: 'The voyage is closed and done; rest in peace.',
    },
    preBattleDialogue: [
      '“I sound my barbaric yawp over the roofs of the world!”',
      '“I contain multitudes! Do I contradict myself?”',
    ],
    sourceNote: 'Alludes to “Song of Myself” and “Leaves of Grass”.',
    hp: BATTLE_CONFIG.healthByRegion.SPRING,
    atk: 56,
    def: 52,
    spd: 48,
    spriteAssetKey: 'poet_walt_whitman',
    primaryColor: '#0ea5e9',
    secondaryColor: '#38bdf8',
    accentColor: '#10b981',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#b45309',
      skinHighlight: '#ffedd5',
      hair: '#e2e8f0',
      hairHighlight: '#ffffff',
      hairShadow: '#94a3b8',
      clothing: '#334155',
      clothingHighlight: '#475569',
      clothingShadow: '#1e293b',
      accent: '#0ea5e9',
      hat: '#78716c',
    },
    moves: [
      {
        id: 'BARBARIC_YAWP',
        name: 'Barbaric Yawp',
        tag: 'HEAVY',
        poemTitle: 'Song of Myself',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: [
          'I too am not a bit tamed, I too am untranslatable,',
          'I sound my barbaric yawp over the roofs of the world.',
        ],
        progressiveStanzas: [
          ['I too am not a bit tamed, I too am untranslatable,', 'I sound my barbaric yawp over the roofs of the world.'],
          ['The last scud of day holds back for me,', 'It flings my likeness after the rest on the shadow’d wilds.'],
          ['I depart as air, I shake my white locks at the runaway sun,', 'I effuse my flesh in eddies, and drift it in lacy jags.'],
          ['I bequeath myself to the dirt to grow from the grass I love,', 'If you want me again look for me under your boot-soles.'],
        ],
        affinity: 'SPRING',
      },
      {
        id: 'BODY_ELECTRIC',
        name: 'Body Electric',
        tag: 'HEAL',
        poemTitle: 'I Sing the Body Electric',
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: [
          'I sing the body electric,',
          'The armies of those I love engirth me.',
        ],
        progressiveStanzas: [
          ['I sing the body electric,', 'The armies of those I love engirth me and I engirth them.'],
          ['O my body! I dare not desert the likes of you in other men nor women,', 'Each part belonging to the soul, divine and clear.'],
          ['The love of the body of man or woman balks account,', 'the body itself balks account.'],
          ['O I say now these are the soul!', 'If these are not the soul, what is the soul?'],
        ],
        affinity: 'SPRING',
      },
      {
        id: 'MULTITUDES',
        name: 'Multitudes',
        tag: 'BUFF',
        poemTitle: 'Song of Myself',
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: [
          'Do I contradict myself?',
          'Very well then I contradict myself,',
          '(I am large, I contain multitudes.)',
        ],
        progressiveStanzas: [
          ['Do I contradict myself?', 'Very well then I contradict myself, (I am large, I contain multitudes.)'],
          ['I concentrate toward them that are nigh, the will has decided,', 'I wait on the door-slab of the world.'],
          ['Who has done his day’s work? who will soonest be through with his supper?', 'Who wishes to walk with me?'],
          ['Will you speak before I am gone?', 'Will you prove already too late?'],
        ],
        affinity: 'SPRING',
      },
      {
        id: 'OPEN_ROAD',
        name: 'Open Road',
        tag: 'LIGHT',
        poemTitle: 'Song of the Open Road',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          'Afoot and light-hearted I take to the open road,',
          'Healthy, free, the world before me.',
        ],
        progressiveStanzas: [
          ['Afoot and light-hearted I take to the open road,', 'Healthy, free, the world before me.'],
          ['The long brown path before me leading wherever I choose,', 'Henceforth I ask not good-fortune, I myself am good-fortune.'],
          ['From this hour I ordain myself loos’d of limits and imaginary lines,', 'Going where I list, my own master total and absolute.'],
          ['Camerado, I give you my hand! Will you give me yourself?', 'Shall we stick by each other as long as we live?'],
        ],
        affinity: 'SPRING',
      },
    ],
  },

  // 4. Rumi (Spring) - 100 HP
  {
    id: 'RUMI',
    name: 'Rumi',
    title: 'The Mystic of Khorasan',
    lifespan: '1207–1273',
    birthplace: 'Balkh (Modern Afghanistan)',
    movement: 'Sufi Mystic',
    season: 'SPRING',
    affinity: 'SPRING',
    tier: 1,
    chapter: 1,
    chapterName: 'Chapter I: Spring',
    locationDescription: 'Rumi’s Sundial Courtyard X:7, Y:33',
    worldCoords: { x: 7, y: 33 },
    fightingStyle: 'Ecstatic Whirling & Divine Radiance',
    tacticalAdvice: 'Uses Reed Flute to skip foe turn and The Turning for heavy Spring damage.',
    defaultArenaId: 'PERSIAN_MOSAIC_COURTYARD',
    bio: '13th-century Persian Sufi mystic whose ecstatic odes celebrate transcendent love and spiritual union.',
    quote: 'Hearken to the reed-flute, how it complains, / Lamenting its banishment from its home.',
    dialogue: {
      intro: "Sit. There is no need to speak yet.",
      preFight: "Come, then. Let us turn a little.",
      midFight: "Good. Again, more quietly.",
      escaped: "Go well.",
      captured: "You listened as well as you spoke. I will walk with you.",
      lose: "You listened as well as you spoke. I will walk with you.",
    },
    preBattleDialogue: ["Come, then. Let us turn a little.", "Listen to the reed."],
    sourceNote: 'The reed-flute lines are E. H. Whinfield’s translation of the Masnavi (1887). Modern versions are in copyright, so the other lines are written in his voice.',
    hp: BATTLE_CONFIG.healthByRegion.SPRING,
    atk: 50,
    def: 52,
    spd: 58,
    spriteAssetKey: 'poet_rumi',
    primaryColor: '#d97706',
    secondaryColor: '#fbbf24',
    accentColor: '#10b981',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#b45309',
      skinHighlight: '#ffedd5',
      hair: '#f8fafc',
      hairHighlight: '#ffffff',
      hairShadow: '#cbd5e1',
      clothing: '#047857',
      clothingHighlight: '#059669',
      clothingShadow: '#064e3b',
      accent: '#fbbf24',
      hat: '#064e3b',
    },
    moves: [
      {
        id: 'ECSTATIC_WHIRL',
        name: "The Turning",
        tag: 'HEAVY',
        poemTitle: "The Turning",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Turn, and let the turning take the grief.", "The sky has been doing this for years."],
        progressiveStanzas: [["Turn, and let the turning take the grief.", "The sky has been doing this for years."], ["One hand up to receive, one hand down to give.", "Nothing stays in you. That is the point."], ["The robe opens like a bell.", "Whatever you were afraid of falls out of the hem."], ["At the center the Friend is standing still.", "Turn until you are standing with him."]],
        affinity: 'SPRING',
      },
      {
        id: 'THE_GUEST_HOUSE',
        name: "Open the Door",
        tag: 'HEAL',
        poemTitle: "Open the Door",
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: ["Someone is knocking. It is a sorrow.", "Give it the good cushion and some bread."],
        progressiveStanzas: [["Someone is knocking. It is a sorrow.", "Give it the good cushion and some bread."], ["Tomorrow it will be a joy at the door,", "and it will want the same cushion."], ["Do not ask your visitors where they came from.", "They were sent. That is enough."], ["Sweep the floor after them,", "and leave the door on the latch."]],
        affinity: 'SPRING',
      },
      {
        id: 'REED_FLUTE',
        name: 'Reed Flute',
        tag: 'DEBUFF',
        poemTitle: 'Song of the Reed',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: ["Hearken to the reed-flute, how it complains,", "Lamenting its banishment from its home:"],
        progressiveStanzas: [["Hearken to the reed-flute, how it complains,", "Lamenting its banishment from its home:"], ["Ever since they tore me from my osier bed,", "My plaintive notes have moved men and women to tears."], ["This plaint of the flute is fire, not mere air.", "Let him who lacks this fire be accounted dead!"], ["'Tis the fire of love that inspires the flute,", "'Tis the ferment of love that possesses the wine."]],
        affinity: 'SPRING',
      },
      {
        id: 'FIELD_BEYOND',
        name: "The Meadow",
        tag: 'LIGHT',
        poemTitle: "The Meadow",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["Past all the arguing there is a meadow.", "I keep a place for you in the grass."],
        progressiveStanzas: [["Past all the arguing there is a meadow.", "I keep a place for you in the grass."], ["Lie down there,", "and the grass forgets which side you were on."], ["You and I, two words.", "In the field they are one breath."], ["Before sunrise the wind comes through the barley", "with a message only the sleepless hear."]],
        affinity: 'SPRING',
      },
    ],
  },

  // ==========================================================================
  // CHAPTER II: SUMMER (120 HP)
  // 5. Pablo Neruda, 6. Federico Garcia Lorca, 7. Maya Angelou, 8. William Blake
  // ==========================================================================

  // 5. Pablo Neruda (Summer) - 120 HP
  {
    id: 'NERUDA',
    name: 'Pablo Neruda',
    title: 'The Poet of Earth and Sea',
    lifespan: '1904–1973',
    birthplace: 'Parral, Chile',
    movement: 'Surrealist / Earthy Lyric',
    season: 'SUMMER',
    affinity: 'SUMMER',
    tier: 2,
    chapter: 2,
    chapterName: 'Chapter II: Summer',
    locationDescription: 'Neruda’s Patio X:33, Y:40',
    worldCoords: { x: 33, y: 40 },
    fightingStyle: 'Surreal Oceanic Flow & Abundant Earth',
    tacticalAdvice: 'Applies Lost for words with Stillness and deals heavy Summer damage with The Sea.',
    defaultArenaId: 'PERSIAN_MOSAIC_COURTYARD',
    bio: 'Nobel laureate Chilean poet whose odes celebrated love, sea tempests, and the geological soul of South America.',
    quote: 'Puedo escribir los versos más tristes esta noche.',
    dialogue: {
      intro: 'Hola, compañero. Neruda. Sit. The sea does the talking in here.',
      preFight: 'Puedo escribir los versos más tristes esta noche.',
      midFight: "The tide is coming in. Speak up, compañero.",
      escaped: 'Like a wave receding into the southern sea, I am gone.',
      captured: "That was well made, like bread. Let's go.",
      lose: "That was well made, like bread. Let's go.",
    },
    preBattleDialogue: ["Puedo escribir los versos más tristes esta noche.", "The tide is coming in."],
    sourceNote: 'His English translations are in copyright; the duel lines are written in his voice, not quoted.',
    hp: BATTLE_CONFIG.healthByRegion.SUMMER,
    atk: 58,
    def: 50,
    spd: 48,
    spriteAssetKey: 'poet_pablo_neruda',
    primaryColor: '#059669',
    secondaryColor: '#34d399',
    accentColor: '#f43f5e',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#c2410c',
      skinHighlight: '#ffedd5',
      hair: '#3f3f46',
      hairHighlight: '#52525b',
      hairShadow: '#27272a',
      clothing: '#065f46',
      clothingHighlight: '#059669',
      clothingShadow: '#064e3b',
      accent: '#34d399',
      hat: '#27272a',
    },
    moves: [
      {
        id: 'OCEAN_SURGE',
        name: "The Sea",
        tag: 'HEAVY',
        poemTitle: "The Sea",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["The sea comes in like a crowd of horses", "and every one of them is shouting."],
        progressiveStanzas: [["The sea comes in like a crowd of horses", "and every one of them is shouting."], ["It promises, and breaks the promise,", "and promises again in salt."], ["Green fist against the rock,", "it never wins and it never stops."], ["I keep a house that faces it", "so the window is never empty."]],
        affinity: 'SUMMER',
      },
      {
        id: 'RED_TOMATO',
        name: "Tomato",
        tag: 'HEAL',
        poemTitle: "Tomato",
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: ["Noon, and the tomato opens", "like a small red sun on the board."],
        progressiveStanzas: [["Noon, and the tomato opens", "like a small red sun on the board."], ["Its juice runs to the edge of the plate", "and the whole kitchen smells of summer."], ["Salt for it, oil for it,", "an onion leaning in like a friend."], ["Eat. The earth did all of this", "without asking for applause."]],
        affinity: 'SUMMER',
      },
      {
        id: 'KEEPING_QUIET',
        name: "Stillness",
        tag: 'DEBUFF',
        poemTitle: "Stillness",
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: ["Let us be still a moment,", "all of us, every engine and every mouth."],
        progressiveStanzas: [["Let us be still a moment,", "all of us, every engine and every mouth."], ["Put down your tools and your opinions.", "Listen to the bread rising."], ["The soldier's boots would rest by the door.", "The clock would forget to hurry."], ["Then we would count to one again,", "and begin, gently, like rain."]],
        affinity: 'SUMMER',
      },
      {
        id: 'SONNET_SEVENTEEN',
        name: "Love Sonnet",
        tag: 'LIGHT',
        poemTitle: "Love Sonnet",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["I love you the way the bread loves the oven,", "without speeches, from the inside out."],
        progressiveStanzas: [["I love you the way the bread loves the oven,", "without speeches, from the inside out."], ["I love you like the root under the stone", "that no one sees, that holds the tree up."], ["I do not know where it started.", "I only know your hand found mine in the dark."], ["Close your eyes. I will keep watch.", "Your breathing is the tide I live beside."]],
        affinity: 'SUMMER',
      },
    ],
  },

  // 6. Federico Garcia Lorca (Summer) - 120 HP
  {
    id: 'LORCA',
    name: 'Federico García Lorca',
    title: 'The Andalusian Duende',
    lifespan: '1898–1936',
    birthplace: 'Fuente Vaqueros, Spain',
    movement: 'Duende / Andalusian Vanguard',
    season: 'SUMMER',
    affinity: 'SUMMER',
    tier: 2,
    chapter: 2,
    chapterName: 'Chapter II: Summer',
    locationDescription: 'Lorca’s Olive Grove X:6, Y:26 (with moon & guitar)',
    worldCoords: { x: 6, y: 26 },
    fightingStyle: 'Flamenco Duende & Nocturnal Moon Cadence',
    tacticalAdvice: 'Applies Lost for words with Romance Sonámbulo and strikes fiercely with Duende.',
    defaultArenaId: 'PERSIAN_MOSAIC_COURTYARD',
    bio: 'Renowned Spanish poet and dramatist whose Romancero gitano and duende explored the dark, passionate soul of folk song.',
    quote: 'Verde que te quiero verde. / Verde viento. Verdes ramas.',
    dialogue: {
      intro: "Sit, sit. I was about to play something.",
      preFight: 'Verde que te quiero verde.',
      midFight: "Wait. There. Did you feel it come up through the floor?",
      escaped: 'Into the olive groves under the crescent moon I slip away.',
      captured: "You sang it. You did not only say it. My guitar is yours.",
      lose: "You sang it. You did not only say it. My guitar is yours.",
    },
    preBattleDialogue: ["Verde que te quiero verde.", "Did you feel it come up through the floor?"],
    sourceNote: 'Quotes the Romancero gitano (1928) in Spanish. His later work is in copyright, so the Duende and guitar lines are written in his voice.',
    hp: BATTLE_CONFIG.healthByRegion.SUMMER,
    atk: 52,
    def: 47,
    spd: 59,
    spriteAssetKey: 'poet_federico_garcia_lorca',
    primaryColor: '#b91c1c',
    secondaryColor: '#dc2626',
    accentColor: '#10b981',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#b45309',
      skinHighlight: '#ffedd5',
      hair: '#18181b',
      hairHighlight: '#27272a',
      hairShadow: '#09090b',
      clothing: '#1c1917',
      clothingHighlight: '#292524',
      clothingShadow: '#0c0a09',
      accent: '#dc2626',
    },
    moves: [
      {
        id: 'DUENDE_STRIKE',
        name: "Duende",
        tag: 'HEAVY',
        poemTitle: "Duende",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["It is not in the throat or in the fingers.", "It is a dark sound that comes up out of the ground."],
        progressiveStanzas: [["It is not in the throat or in the fingers.", "It is a dark sound that comes up out of the ground."], ["It wants the wound, not the bandage.", "It wants the singer to bleed a little."], ["Throw away the pretty notes.", "The old woman stamping in the doorway knows more than you."], ["When it comes, nobody claps.", "They cross themselves and look at the floor."]],
        affinity: 'SUMMER',
      },
      {
        id: 'WEEPING_GUITAR',
        name: "The Guitar",
        tag: 'BUFF',
        poemTitle: "The Guitar",
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: ["Six strings, and every one in mourning.", "Play it, and the whole street listens."],
        progressiveStanzas: [["Six strings, and every one in mourning.", "Play it, and the whole street listens."], ["It complains of the south, the heat, the dust,", "the girl who did not come to the window."], ["Give it wine and it sings of thirst.", "Give it a dance and it sings of a grave."], ["A wooden heart in a dark room,", "and a hand that knows where it hurts."]],
        affinity: 'SUMMER',
      },
      {
        id: 'GREEN_WIND',
        name: 'Green Wind',
        tag: 'STATUS',
        poemTitle: 'Romance Sonambulo',
        effectType: 'STATUS',
        maxReadings: BATTLE_CONFIG.statusReadings,
        powerLabel: 'STATUS',
        descriptionShort: 'STATUS: Lost for words — target skips turn (2 readings).',
        stanzas: [
          'Verde viento. Verdes ramas.',
          'El barco sobre la mar y el caballo en la montaña.',
        ],
        progressiveStanzas: [
          ['Verde que te quiero verde.', 'Verde viento. Verdes ramas.'],
          ['El barco sobre la mar', 'y el caballo en la montaña.'],
          ['Con la sombra en la cintura', 'ella sueña en su baranda.'],
          ['Bajo la luna gitana,', 'las cosas la están mirando y ella no puede mirarlas.'],
        ],
        affinity: 'SUMMER',
      },
      {
        id: 'FIVE_AFTERNOON',
        name: "Luna, Luna",
        tag: 'LIGHT',
        poemTitle: "Romance de la luna, luna",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["La luna vino a la fragua", "con su polisón de nardos."],
        progressiveStanzas: [["La luna vino a la fragua", "con su polisón de nardos."], ["El niño la mira, mira.", "El niño la está mirando."], ["Huye luna, luna, luna,", "que ya siento sus caballos."], ["Por el cielo va la luna", "con un niño de la mano."]],
        affinity: 'SUMMER',
      },
    ],
  },

  // 7. Maya Angelou (Summer) - 120 HP
  {
    id: 'ANGELOU',
    name: 'Maya Angelou',
    title: 'Voice of Unbroken Resilience',
    lifespan: '1928–2014',
    birthplace: 'St. Louis, Missouri',
    movement: 'Lyrical Empowerment',
    season: 'SUMMER',
    affinity: 'SUMMER',
    tier: 2,
    chapter: 2,
    chapterName: 'Chapter II: Summer',
    locationDescription: 'Angelou’s Dais on East Side of Square X:34, Y:25',
    worldCoords: { x: 34, y: 25 },
    fightingStyle: 'Unbroken Resilience & Triumphant Rise',
    tacticalAdvice: 'Bolsters power with Stride and strikes with Rising.',
    defaultArenaId: 'GOLDEN_RISING_SUN_SANCTUARY',
    bio: 'Celebrated poet and civil rights icon whose booming verse lifted generations with dignity and pride.',
    quote: '',
    dialogue: {
      intro: 'Well, good afternoon. Come stand here a minute. Look at that.',
      preFight: "All right, now. Stand up straight and say it like you mean it.",
      midFight: "Mm. That's it. Don't you sit down now.",
      escaped: "I'll be going now. You keep at it.",
      captured: "Well. You did that beautifully. Get the legal pad, baby, we're going up.",
      lose: "Well. You did that beautifully. Get the legal pad, baby, we're going up.",
    },
    preBattleDialogue: ["All right, now. Stand up straight.", "Say it like you mean it."],
    sourceNote: 'Her poems are in copyright; the duel lines are written in her voice, not quoted.',
    hp: BATTLE_CONFIG.healthByRegion.SUMMER,
    atk: 56,
    def: 56,
    spd: 49,
    spriteAssetKey: 'poet_maya_angelou',
    primaryColor: '#e11d48',
    secondaryColor: '#f43f5e',
    accentColor: '#fbbf24',
    portraitPalette: {
      skin: '#78350f',
      skinShadow: '#451a03',
      skinHighlight: '#92400e',
      hair: '#1c1917',
      hairHighlight: '#292524',
      hairShadow: '#0c0a09',
      clothing: '#9f1239',
      clothingHighlight: '#be123c',
      clothingShadow: '#881337',
      accent: '#fbbf24',
      hat: '#e11d48',
    },
    moves: [
      {
        id: 'STILL_I_RISE',
        name: "Rising",
        tag: 'HEAVY',
        poemTitle: "Rising",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Write your history in a crooked hand.", "I will stand up out of the margins."],
        progressiveStanzas: [["Write your history in a crooked hand.", "I will stand up out of the margins."], ["I have the patience of the tide,", "and the tide has never lost."], ["Call me what you like.", "I answer to my grandmother's name."], ["I carry what my people carried", "and set it down here, in the light."]],
        affinity: 'SUMMER',
      },
      {
        id: 'PHENOMENAL_STRIDE',
        name: "Stride",
        tag: 'BUFF',
        poemTitle: "Stride",
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: ["Watch me cross a room.", "The room learns something."],
        progressiveStanzas: [["Watch me cross a room.", "The room learns something."], ["It is not the dress. It is not the shoes.", "It is the way the floor agrees with me."], ["You keep asking what the secret is.", "The secret is I stopped asking you."], ["Hips, hands, the set of the chin,", "a whole woman, all at once."]],
        affinity: 'SUMMER',
      },
      {
        id: 'CAGED_BIRD_SONG',
        name: "Birdsong",
        tag: 'HEAL',
        poemTitle: "Birdsong",
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: ["Even behind the bars, the throat stays open.", "A song is the one thing they cannot clip."],
        progressiveStanzas: [["Even behind the bars, the throat stays open.", "A song is the one thing they cannot clip."], ["Someone on the far hill will hear it", "and know you are still here."], ["Sing low if you must. Sing anyway.", "The air belongs to everybody."], ["When the door opens, and it will open,", "you will already know the tune."]],
        affinity: 'SUMMER',
      },
      {
        id: 'MORNING_PULSE',
        name: "Morning",
        tag: 'LIGHT',
        poemTitle: "Morning",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["Here is the morning, new as a coin.", "Nobody has spent it yet."],
        progressiveStanzas: [["Here is the morning, new as a coin.", "Nobody has spent it yet."], ["The river does not care whose child you are.", "It runs to everybody."], ["Turn around and look at what we came through.", "Now turn back. The road is this way."], ["Lift your face. The light is not finished.", "Neither are you."]],
        affinity: 'SUMMER',
      },
    ],
  },

  // 8. William Blake (Summer) - 120 HP
  {
    id: 'BLAKE',
    name: 'William Blake',
    title: 'The Visionary Mystic',
    lifespan: '1757–1827',
    birthplace: 'London, England',
    movement: 'Romantic / Prophetic',
    season: 'SUMMER',
    affinity: 'SUMMER',
    tier: 2,
    chapter: 2,
    chapterName: 'Chapter II: Summer',
    locationDescription: 'Blake’s Kiln Yard X:13, Y:32',
    worldCoords: { x: 13, y: 32 },
    fightingStyle: 'Visionary Furnace & Fiery Contraries',
    tacticalAdvice: 'Debuffs foe with Mind-Forg’d Chains and strikes with Tyger Blaze.',
    defaultArenaId: 'PERSIAN_MOSAIC_COURTYARD',
    bio: 'Visionary poet and engraver whose prophetic works balanced the Songs of Innocence and Experience in burning symmetry.',
    quote: 'Tyger Tyger, burning bright, / In the forests of the night.',
    dialogue: {
      intro: "Good morrow. Blake. I'm engraving, mind the plates.",
      preFight: 'Tyger Tyger, burning bright.',
      midFight: "Energy is eternal delight. More of it.",
      escaped: 'The fiery vision dissolves into the London smoke.',
      captured: "If the doors of perception were cleansed, every stanza would shine like that. I'll join your press.",
      lose: "If the doors of perception were cleansed, every stanza would shine like that. I'll join your press.",
    },
    preBattleDialogue: [
      '“Tyger Tyger, burning bright in the forests of the night!”',
      '“Did he who made the Lamb make thee?”',
    ],
    sourceNote: 'Alludes to “The Tyger”, “The Lamb”, and “Auguries of Innocence”.',
    hp: BATTLE_CONFIG.healthByRegion.SUMMER,
    atk: 58,
    def: 50,
    spd: 48,
    spriteAssetKey: 'poet_william_blake',
    primaryColor: '#f59e0b',
    secondaryColor: '#fbbf24',
    accentColor: '#dc2626',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#c2410c',
      skinHighlight: '#ffedd5',
      hair: '#b45309',
      hairHighlight: '#f59e0b',
      hairShadow: '#78350f',
      clothing: '#b45309',
      clothingHighlight: '#d97706',
      clothingShadow: '#78350f',
      accent: '#fbbf24',
    },
    moves: [
      {
        id: 'TYGER_BLAZE',
        name: 'Tyger Blaze',
        tag: 'HEAVY',
        poemTitle: 'The Tyger',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: [
          'Tyger Tyger, burning bright,',
          'In the forests of the night;',
          'What immortal hand or eye,',
          'Could frame thy fearful symmetry?',
        ],
        progressiveStanzas: [
          ['Tyger Tyger, burning bright,', 'In the forests of the night; What immortal hand or eye, could frame thy fearful symmetry?'],
          ['In what distant deeps or skies', 'Burnt the fire of thine eyes? On what wings dare he aspire? What the hand, dare seize the fire?'],
          ['And what shoulder, & what art,', 'Could twist the sinews of thy heart? And when thy heart began to beat, what dread hand? & what dread feet?'],
          ['When the stars threw down their spears', 'And water’d heaven with their tears: Did he smile his work to see? Did he who made the Lamb make thee?'],
        ],
        affinity: 'SUMMER',
      },
      {
        id: 'THE_LAMB',
        name: 'The Lamb',
        tag: 'LIGHT',
        poemTitle: 'The Lamb',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          'Little Lamb who made thee',
          'Dost thou know who made thee',
          'Gave thee life & bid thee feed.',
        ],
        progressiveStanzas: [
          ['Little Lamb who made thee', 'Dost thou know who made thee? Gave thee life & bid thee feed by the stream & o’er the mead.'],
          ['Gave thee clothing of delight,', 'Softest clothing wooly bright; Gave thee such a tender voice, making all the vales rejoice!'],
          ['Little Lamb I’ll tell thee,', 'Little Lamb I’ll tell thee! He is called by thy name, for he calls himself a Lamb.'],
          ['He is meek & he is mild,', 'He became a little child: I a child & thou a lamb, we are called by his name.'],
        ],
        affinity: 'SUMMER',
      },
      {
        id: 'FEARFUL_SYMMETRY',
        name: 'Fearful Symmetry',
        tag: 'BUFF',
        poemTitle: 'The Tyger',
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: [
          'What the hammer? what the chain,',
          'In what furnace was thy brain?',
        ],
        progressiveStanzas: [
          ['What the hammer? what the chain,', 'In what furnace was thy brain? What the anvil? what dread grasp, dare its deadly terrors clasp!'],
          ['To see a World in a Grain of Sand', 'And a Heaven in a Wild Flower, hold Infinity in the palm of your hand and Eternity in an hour.'],
          ['A Robin Red breast in a Cage', 'Puts all Heaven in a Rage. A skylark wounded in the wing, a Cherubim does cease to sing.'],
          ['Tyger Tyger burning bright,', 'In the forests of the night: What immortal hand or eye, dare frame thy fearful symmetry?'],
        ],
        affinity: 'SUMMER',
      },
      {
        id: 'MIND_CHAINS',
        name: 'Mind-Forg’d Chains',
        tag: 'DEBUFF',
        poemTitle: 'London',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: [
          'In every cry of every Man,',
          'In every Infant’s cry of fear,',
          'The mind-forg’d manacles I hear.',
        ],
        progressiveStanzas: [
          ['I wander thro’ each charter’d street,', 'Near where the charter’d Thames does flow, and mark in every face I meet marks of weakness, marks of woe.'],
          ['In every cry of every Man,', 'In every Infant’s cry of fear, in every voice, in every ban, the mind-forg’d manacles I hear.'],
          ['How the Chimney-sweeper’s cry', 'Every black’ning Church appalls; and the hapless Soldier’s sigh runs in blood down Palace walls.'],
          ['The youthful Harlot’s curse', 'Blasts the new-born Infant’s tear, and blights with plagues the Marriage hearse.'],
        ],
        affinity: 'SUMMER',
      },
    ],
  },

  // ==========================================================================
  // CHAPTER III: AUTUMN (140 HP)
  // 9. Matsuo Basho, 10. Li Bai, 11. Sor Juana Ines de la Cruz, 12. Charles Bukowski
  // ==========================================================================

  // 9. Matsuo Basho (Autumn) - 140 HP
  {
    id: 'BASHO',
    name: 'Matsuo Bashō',
    title: 'The Zen Haiku Master',
    lifespan: '1644–1694',
    birthplace: 'Iga Province, Japan',
    movement: 'Zen Haiku',
    season: 'AUTUMN',
    affinity: 'AUTUMN',
    tier: 3,
    chapter: 3,
    chapterName: 'Chapter III: Autumn',
    locationDescription: 'Basho’s Bank along River X:50, Y:31',
    worldCoords: { x: 50, y: 31 },
    fightingStyle: 'Haiku Stillness & Water Ripple Defense',
    tacticalAdvice: 'Applies Lost for words with Autumn Crow and deals Autumn damage with Old Pond Splash.',
    defaultArenaId: 'MISTY_BAMBOO_GROVE',
    bio: 'Supreme master of haiku who wandered Edo Japan, capturing transient moments of stillness in three distilled lines.',
    quote: 'Furuike ya / kawazu tobikomu / mizu no oto',
    dialogue: {
      intro: "I came on foot. The rains were late this year.",
      preFight: 'An old pond. A frog jumps in.',
      midFight: "Slowly. There is no one behind us on the road.",
      escaped: 'On a withered branch a crow alights; autumn twilight.',
      captured: 'Lightness in the verse, stillness in the pond. My walking staff is yours.',
      lose: 'Lightness in the verse, stillness in the pond. My walking staff is yours.',
    },
    preBattleDialogue: [
      '“The old pond: a frog leaps in, the sound of water.”',
      '“Summer grasses: all that remains of warriors’ dreams.”',
    ],
    sourceNote: 'Alludes to Oku no Hosomichi and classical haiku.',
    hp: BATTLE_CONFIG.healthByRegion.AUTUMN,
    atk: 46,
    def: 58,
    spd: 54,
    spriteAssetKey: 'poet_matsuo_basho',
    primaryColor: '#0d9488',
    secondaryColor: '#2dd4bf',
    accentColor: '#10b981',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#b45309',
      skinHighlight: '#ffedd5',
      hair: '#71717a',
      hairHighlight: '#a1a1aa',
      hairShadow: '#3f3f46',
      clothing: '#134e4a',
      clothingHighlight: '#0f766e',
      clothingShadow: '#042f2e',
      accent: '#2dd4bf',
      hat: '#a8a29e',
    },
    moves: [
      {
        id: 'OLD_POND_SPLASH',
        name: 'Old Pond Splash',
        tag: 'HEAVY',
        poemTitle: 'The Old Pond',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: [
          '古池や (Furu ike ya)',
          '蛙飛びこむ (Kawazu tobikomu)',
          '水の音 (Mizu no oto)',
        ],
        progressiveStanzas: [
          ['古池や (An ancient pond)', '蛙飛びこむ (A frog leaps in)', '水の音 (The sound of water)'],
          ['五月雨を (Gathering early summer rains)', 'あつめて早し (Rushing swiftly onward)', '最上川 (The Mogami River)'],
          ['荒海や (Rough stormy sea)', '佐渡によこたふ (Reaching across to Sado)', '天の河 (The River of Heaven)'],
          ['旅に病んで (Fallen sick on a journey)', '夢は枯野を (My dreams wander over)', 'かけ廻る (A withered field)'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'SUMMER_GRASSES',
        name: 'Summer Grasses',
        tag: 'DEBUFF',
        poemTitle: 'Summer Grasses',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: [
          '夏草や (Natsugusa ya)',
          '兵どもが (Tsuwamono-domo ga)',
          '夢の跡 (Yume no ato)',
        ],
        progressiveStanzas: [
          ['夏草や (Summer grass)', '兵どもが (of the soldiers)', '夢の跡 (the place their dreams were)'],
          ['道のべの (By the roadside)', '木槿は馬に (Rose of Sharon petals)', '食はれけり (Eaten by my horse)'],
          ['野を横に (Across the wide field)', '馬牽きむけよ (Turn the horse toward)', 'ほととぎす (The cuckoo’s call)'],
          ['さまざまの (Many, many things)', '事思ひ出す (Come to mind now)', '桜かな (Cherry blossoms)'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'AUTUMN_CROW',
        name: 'Autumn Crow',
        tag: 'STATUS',
        poemTitle: 'Autumn Crow',
        effectType: 'STATUS',
        maxReadings: BATTLE_CONFIG.statusReadings,
        powerLabel: 'STATUS',
        descriptionShort: 'STATUS: Lost for words — target skips turn (2 readings).',
        stanzas: [
          '枯枝に (Kareeda ni)',
          '烏のとまりけり (Karasu no tomarikeri)',
          '秋の暮 (Aki no kure)',
        ],
        progressiveStanzas: [
          ['枯枝に (On a withered bough)', '烏のとまりけり (A solitary crow perches)', '秋の暮 (Autumn twilight)'],
          ['行春や (Spring passing)', '鳥啼き魚の (Birds weep and the eyes of fish)', '目は泪 (Are filled with tears)'],
          ['この道や (This road)', '行く人なしに (no one walking it)', '秋の暮 (autumn evening)'],
          ['秋深き (Autumn deepening)', '隣は何を (What does the neighbor do?)', 'する人ぞ (How does he live?)'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'CICADA_STILLNESS',
        name: 'Cicada Stillness',
        tag: 'LIGHT',
        poemTitle: 'Stillness',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          '閑さや (Shizukesa ya)',
          '岩にしみ入る (Iwa ni shimi-iru)',
          '蝉の声 (Semi no koe)',
        ],
        progressiveStanzas: [
          ['閑さや (Quiet)', '岩にしみ入る (soaking into the rocks)', '蝉の声 (the cicada’s voice)'],
          ['初時雨 (First winter rain)', '猿も小蓑を (Even the little monkey)', 'ほしげなり (Seems to want a tiny raincoat)'],
          ['名月や (Harvest moon)', '池をめぐりて (Pacing around the pond)', '夜もすがら (All through the night)'],
          ['草の戸も (Even my grass hut)', '住み替る代ぞ (Will change owners now)', '雛の家 (A doll’s house)'],
        ],
        affinity: 'AUTUMN',
      },
    ],
  },

  // 10. Li Bai (Autumn) - 140 HP
  {
    id: 'LI_BAI',
    name: 'Li Bai',
    title: 'The Poet Immortal',
    lifespan: '701–762',
    birthplace: 'Tang Empire, China',
    movement: 'Tang Classical / Daoist',
    season: 'AUTUMN',
    affinity: 'AUTUMN',
    tier: 3,
    chapter: 3,
    chapterName: 'Chapter III: Autumn',
    locationDescription: 'Li Bai’s Pavilion over Koi Pond X:6, Y:18',
    worldCoords: { x: 6, y: 18 },
    fightingStyle: 'Daoist Swiftness & Celestial Torrent',
    tacticalAdvice: 'Applies Lost for words with Drunken Shadow and strikes with River Torrent.',
    defaultArenaId: 'MISTY_BAMBOO_GROVE',
    bio: 'Celestial genius of the Tang Dynasty, renowned for wine-fueled moonlit reveries and spontaneous lyrics of lightness.',
    quote: 'A cup of wine, under the flowering trees; / I drink alone, for no friend is near.',
    dialogue: {
      intro: 'I raise my cup and invite the moon.',
      preFight: 'The Yellow River comes from heaven, rushing to the sea!',
      midFight: "Another cup. The moon has only just sat down.",
      escaped: 'Riding the back of a celestial whale, I return to the sky.',
      captured: "Well sung. Go on ahead. I will bring the gourd.",
      lose: "Well sung. Go on ahead. I will bring the gourd.",
    },
    preBattleDialogue: [
      '“The Yellow River comes from heaven, rushing to the sea!”',
      '“Life in this world is but a big dream; why toil our lives away?”',
    ],
    sourceNote: 'Alludes to “Bring in the Wine” and “Drinking Alone Under the Moon”.',
    hp: BATTLE_CONFIG.healthByRegion.AUTUMN,
    atk: 57,
    def: 45,
    spd: 58,
    spriteAssetKey: 'poet_li_bai',
    primaryColor: '#0891b2',
    secondaryColor: '#67e8f9',
    accentColor: '#facc15',
    portraitPalette: {
      skin: '#fef08a',
      skinShadow: '#d97706',
      skinHighlight: '#fffbeb',
      hair: '#1e293b',
      hairHighlight: '#334155',
      hairShadow: '#0f172a',
      clothing: '#155e75',
      clothingHighlight: '#0e7490',
      clothingShadow: '#083344',
      accent: '#67e8f9',
      hat: '#0e7490',
    },
    moves: [
      {
        id: 'RIVER_TORRENT',
        name: 'River Torrent',
        tag: 'HEAVY',
        poemTitle: 'Bring in the Wine',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: [
          '君不见黄河之水天上来 (Yellow River waters come from heaven)',
          '奔流到海不复回 (Rushing to the ocean, never to return!)',
        ],
        progressiveStanzas: [
          ['君不见黄河之水天上来 (See how the Yellow River’s waters come from heaven)', '奔流到海不复回 (Rushing to the ocean, never to return!)'],
          ['君不见高堂明镜悲白发 (See how in bright mirrors gray hair brings grief)', '朝如青丝暮成雪 (Silk threads at dawn, by dusk like winter snow!)'],
          ['人生得意须尽欢 (In life, when fortune smiles, drink to your fill)', '莫使金樽空对月 (Never let the golden goblet face the moon empty!)'],
          ['天生我材必有用 (Heaven gave me talent and surely a purpose)', '千金散尽还复来 (A thousand gold pieces scattered will return again!)'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'MOON_INVITATION',
        name: 'Moon Invitation',
        tag: 'BUFF',
        poemTitle: 'Drinking Alone Under the Moon',
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: [
          '举杯邀明月 (I raise my cup to invite the moon)',
          '对影成三人 (Facing my shadow, we are three!)',
        ],
        progressiveStanzas: [
          ['花间一壶酒 (A jug of wine amid the blossoms)', '独酌无相亲 (Drinking alone with no friend near)'],
          ['举杯邀明月 (I raise my cup to invite the moon)', '对影成三人 (Facing my shadow, we become three!)'],
          ['月既不解饮 (The moon knows nothing of drinking wine)', '影徒随我身 (My shadow only tags along behind)'],
          ['暂伴月将影 (For now with the moon and shadow together)', '行乐须及春 (One must make merry while springtime lasts!)'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'MOUNTAIN_WATERFALL',
        name: 'Mountain Waterfall',
        tag: 'LIGHT',
        poemTitle: 'Waterfall at Mount Lu',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          '飞流直下三千尺 (Flying torrent plunged three thousand feet straight down)',
          '疑是银河落九天 (Suspecting the Milky Way fell from ninth heaven)',
        ],
        progressiveStanzas: [
          ['日照香炉生紫烟 (Sunlight on Incense Burner Peak weaves purple haze)', '遥看瀑布挂前川 (Far off, a waterfall hangs across the river gorge)'],
          ['飞流直下三千尺 (Its flying torrent plunges three thousand feet)', '疑是银河落九天 (As if the Milky Way had fallen from high heaven!)'],
          ['日照香炉生紫烟 (Sunlight on Incense Burner Peak weaves purple haze)', '遥看瀑布挂前川 (Far off, a waterfall hangs across the river gorge)'],
          ['飞流直下三千尺 (Its flying torrent plunges three thousand feet)', '疑是银河落九天 (As if the Milky Way had fallen from high heaven!)'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'DRUNKEN_SHADOW',
        name: 'Drunken Shadow',
        tag: 'DEBUFF',
        poemTitle: 'Drinking Alone Under the Moon',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: [
          'I dance and my shadow tumbles,',
          'I sing and the moon wanders.',
        ],
        progressiveStanzas: [
          ['我歌月徘徊 (I sing and the moon wanders round and round)', '我舞影零乱 (I dance and my shadow tumbles scattered in the night)'],
          ['醒时同交欢 (While sober, we share delight together)', '醉后各分散 (When drunk, each parts on their own lonely road)'],
          ['永结无情游 (Bound forever in a friendship free of care)', '相期邈云汉 (We pledge to meet beyond the distant Milky Way)'],
          ['月既不解饮 (The moon knows nothing of drinking wine)', '影徒随我身 (My shadow only tags along behind)'],
        ],
        affinity: 'AUTUMN',
      },
    ],
  },

  // 11. Sor Juana Ines de la Cruz (Autumn) - 140 HP
  {
    id: 'SOR_JUANA',
    name: 'Sor Juana Inés de la Cruz',
    title: 'The Tenth Muse of Mexico',
    lifespan: '1648–1695',
    birthplace: 'San Jerónimo Nepantla, New Spain',
    movement: 'Baroque Intellectual',
    season: 'AUTUMN',
    affinity: 'AUTUMN',
    tier: 3,
    chapter: 3,
    chapterName: 'Chapter III: Autumn',
    locationDescription: 'Athenaeum Archive Alcove on West Side X:23, Y:17',
    worldCoords: { x: 23, y: 17 },
    fightingStyle: 'Baroque Dialectic & Intellectual Sublimity',
    tacticalAdvice: 'Applies Lost for words with Primero Sueño and lowers foe damage with Foolish Men.',
    defaultArenaId: 'GOLDEN_RISING_SUN_SANCTUARY',
    bio: 'Baroque nun whose formidable intellect, philosophical sonnets, and defense of women’s right to study astonished New Spain.',
    quote: 'Hombres necios que acusáis / a la mujer sin razón',
    dialogue: {
      intro: 'Who has forbidden women to engage in private studies?',
      preFight: 'Foolish men, who accuse women without reason.',
      midFight: "Your reasoning holds. Let us see if your measure does.",
      escaped: 'The cloister gates close; my thoughts remain free.',
      captured: 'Understanding is the highest crown. I will lend my quills to your anthology.',
      lose: 'Understanding is the highest crown. I will lend my quills to your anthology.',
    },
    preBattleDialogue: [
      '“Foolish men who accuse women without reason, behold your defeat!”',
      '“Pyramidal shadow climbs toward the stars; my intellect awakens.”',
    ],
    sourceNote: 'Alludes to “Hombres Necios” and “Primero Sueño”.',
    hp: BATTLE_CONFIG.healthByRegion.AUTUMN,
    atk: 53,
    def: 55,
    spd: 52,
    spriteAssetKey: 'poet_sor_juana',
    primaryColor: '#c026d3',
    secondaryColor: '#e879f9',
    accentColor: '#fbbf24',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#c2410c',
      skinHighlight: '#ffedd5',
      hair: '#18181b',
      hairHighlight: '#27272a',
      hairShadow: '#09090b',
      clothing: '#f8fafc',
      clothingHighlight: '#ffffff',
      clothingShadow: '#cbd5e1',
      accent: '#c026d3',
      hat: '#09090b',
    },
    moves: [
      {
        id: 'PRIMERO_SUENO',
        name: 'Primero Sueño',
        tag: 'HEAVY',
        poemTitle: 'Primero Sueño',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Piramidal, funesta, de la tierra", "nacida sombra, al cielo encaminaba"],
        progressiveStanzas: [["Piramidal, funesta, de la tierra", "nacida sombra, al cielo encaminaba"], ["de vanos obeliscos punta altiva,", "escalar pretendiendo las estrellas;"], ["si bien sus luces bellas", "—exentas siempre, siempre rutilantes—"], ["la tenebrosa guerra", "que con negros vapores le intimaba"]],
        affinity: 'AUTUMN',
      },
      {
        id: 'RATIONAL_SOUL',
        name: 'Rational Soul',
        tag: 'LIGHT',
        poemTitle: 'Respuesta a Sor Filotea',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["Have women not a reasoning soul, as men do?", "Then let them use it."],
        progressiveStanzas: [["Have women not a reasoning soul, as men do?", "Then let them use it."], ["Who forbade us the books?", "Not the One who made the mind."], ["Si Aristóteles hubiera guisado,", "mucho más hubiera escrito."], ["The soul is neither man nor woman", "when it is reaching for the truth."]],
        affinity: 'AUTUMN',
      },
      {
        id: 'FOOLISH_MEN',
        name: 'Foolish Men',
        tag: 'DEBUFF',
        poemTitle: 'Hombres Necios',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: [
          'Hombres necios que acusáis a la mujer sin razón,',
          'sin ver que sois la ocasión de lo mismo que culpáis.',
        ],
        progressiveStanzas: [
          ['Hombres necios que acusáis a la mujer sin razón,', 'sin ver que sois la ocasión de lo mismo que culpáis.'],
          ['Si con ansia sin igual solicitáis su desdén,', '¿por qué queréis que obren bien si las incitáis al mal?'],
          ['Combatís su resistencia y luego, con gravedad,', 'decís que fue liviandad lo que hizo la diligencia.'],
          ['¿O cuál es más de culpar, aunque cualquiera mal haga:', 'la que peca por la paga o el que paga por pecar?'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'PAINTED_DECEIT',
        name: 'Painted Deceit',
        tag: 'BUFF',
        poemTitle: 'A su Retrato',
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: ["Este, que ves, engaño colorido,", "que del arte ostentando los primores,"],
        progressiveStanzas: [["Este, que ves, engaño colorido,", "que del arte ostentando los primores,"], ["con falsos silogismos de colores", "es cauteloso engaño del sentido;"], ["es un vano artificio del cuidado,", "es una flor al viento delicada,"], ["es un afán caduco y, bien mirado,", "es cadáver, es polvo, es sombra, es nada."]],
        affinity: 'AUTUMN',
      },
    ],
  },

  // 12. Charles Bukowski (Autumn) - 140 HP
  {
    id: 'BUKOWSKI',
    name: 'Charles Bukowski',
    title: 'The Hard-Bitten Realist',
    lifespan: '1920–1994',
    birthplace: 'Andernach, Germany / Los Angeles, CA',
    movement: 'Dirty Realism',
    season: 'AUTUMN',
    affinity: 'AUTUMN',
    tier: 3,
    chapter: 3,
    chapterName: 'Chapter III: Autumn',
    locationDescription: 'Inside Nightingale & Quill Taproom X:12, Y:5',
    worldCoords: { x: 30, y: 30 },
    fightingStyle: 'Taproom Tenacity & Bluebird Defiance',
    tacticalAdvice: 'Heals with Soft Spot and smashes with All the Way.',
    defaultArenaId: 'MID_CENTURY_RAIN_STUDY',
    bio: 'Underground poet of the Skid Row typewriter, dive bars, and horse tracks whose stripped-down lines captured survival and grit.',
    quote: '',
    dialogue: {
      intro: "You're in the bartender's way. Sit.",
      preFight: "Okay, kid. Let's see it.",
      midFight: "That one landed.",
      escaped: 'I’m heading out the back door into the rain.',
      captured: "Good. That was good. I'll get the next round.",
      lose: "Good. That was good. I'll get the next round.",
    },
    preBattleDialogue: ["Okay, kid. Let's see it.", "That one landed."],
    sourceNote: 'His poems are in copyright; the duel lines are written in his voice, not quoted.',
    hp: BATTLE_CONFIG.healthByRegion.AUTUMN,
    atk: 58,
    def: 56,
    spd: 45,
    spriteAssetKey: 'poet_charles_bukowski',
    primaryColor: '#78350f',
    secondaryColor: '#b45309',
    accentColor: '#38bdf8',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#b45309',
      skinHighlight: '#ffedd5',
      hair: '#44403c',
      hairHighlight: '#78716c',
      hairShadow: '#292524',
      clothing: '#292524',
      clothingHighlight: '#44403c',
      clothingShadow: '#1c1917',
      accent: '#38bdf8',
    },
    moves: [
      {
        id: 'BLUEBIRD_GUARD',
        name: "Soft Spot",
        tag: 'HEAL',
        poemTitle: "Soft Spot",
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: ["there's something soft in me", "and i keep it under the floorboards"],
        progressiveStanzas: [["there's something soft in me", "and i keep it under the floorboards"], ["i feed it whiskey and bad news", "so nobody at the track can see it"], ["some nights i let it up for air", "when the radio's on and the street's asleep"], ["it sits on the typewriter till dawn", "and neither of us says a word about it"]],
        affinity: 'AUTUMN',
      },
      {
        id: 'ROLL_THE_DICE',
        name: "All the Way",
        tag: 'HEAVY',
        poemTitle: "All the Way",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["if you're going to do it, do the whole thing", "or stay home and water the lawn"],
        progressiveStanzas: [["if you're going to do it, do the whole thing", "or stay home and water the lawn"], ["it'll cost you jobs and women and sleep", "and maybe the little sense you had"], ["they'll laugh at you in rooms you can't afford.", "let them. the rent's not the point"], ["and when it finally comes off the page right", "you'll know nothing else was ever close"]],
        affinity: 'AUTUMN',
      },
      {
        id: 'BEER_TAP_SLAM',
        name: "Last Call",
        tag: 'LIGHT',
        poemTitle: "Last Call",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["the glass comes down hard on the scarred wood", "and the bartender doesn't even look"],
        progressiveStanzas: [["the glass comes down hard on the scarred wood", "and the bartender doesn't even look"], ["the typewriter upstairs sounds like a small war", "and i'm winning it, sort of"], ["the horses ran badly today.", "i ran worse and came home anyway"], ["three a.m. and the line finally lands", "like a fly on the rim of the beer"]],
        affinity: 'AUTUMN',
      },
      {
        id: 'LAUGHING_HEART',
        name: "Ways Out",
        tag: 'BUFF',
        poemTitle: "Ways Out",
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: ["your life isn't theirs.", "don't hand it over in a paper bag"],
        progressiveStanzas: [["your life isn't theirs.", "don't hand it over in a paper bag"], ["look around. there's a door in every wall", "most people paint over"], ["use what you've got while you've got it.", "the clock's no friend but it's honest"], ["one lamp in a bad room", "is still a lamp"]],
        affinity: 'AUTUMN',
      },
    ],
  },

  // 12b. Charles Baudelaire (Autumn) - 140 HP
  {
    id: 'baudelaire',
    name: 'Charles Baudelaire',
    title: 'The Poet of Spleen and Ideal',
    lifespan: '1821–1867',
    birthplace: 'Paris, France',
    movement: 'Symbolism / Modernity',
    season: 'AUTUMN',
    affinity: 'AUTUMN',
    tier: 3,
    chapter: 3,
    chapterName: 'Chapter III: Autumn',
    locationDescription: 'The Rented Room in The Town X:3, Y:3',
    worldCoords: { x: 3, y: 3 },
    fightingStyle: 'Spleen & Ideal Melancholy',
    tacticalAdvice: 'Debuffs outgoing damage with Spleen and strikes with Fleurs du Mal.',
    defaultArenaId: 'MID_CENTURY_RAIN_STUDY',
    bio: 'Pioneering French poet whose masterwork Les Fleurs du mal revolutionized modern lyricism, uncovering dark beauty and the eternal tension of spleen and ideal.',
    quote: 'Hypocrite lecteur, — mon semblable, — mon frère!',
    dialogue: {
      intro: 'Let us descend into the spleen and the ideal.',
      preFight: 'Let us descend into the spleen and the ideal.',
      midFight: "On deck the albatross is a joke. In the storm he is a king.",
      escaped: 'Very well. The city has grown tedious anyway.',
      captured: 'You have extracted beauty from the dark. I am with you.',
      lose: 'You have extracted beauty from the dark. I am with you.',
    },
    preBattleDialogue: [
      '“Let us descend into the spleen and the ideal.”',
      '“On deck the albatross is a joke. In the storm he is a king.”',
    ],
    sourceNote: 'Quotes Les Fleurs du mal in French.',
    hp: 140,
    atk: 55,
    def: 48,
    spd: 52,
    spriteAssetKey: 'poet_charles_baudelaire',
    primaryColor: '#581c87',
    secondaryColor: '#7e22ce',
    accentColor: '#eab308',
    portraitPalette: {
      skin: '#fef3c7',
      skinShadow: '#c2410c',
      skinHighlight: '#ffffff',
      hair: '#18181b',
      hairHighlight: '#27272a',
      hairShadow: '#09090b',
      clothing: '#18181b',
      clothingHighlight: '#27272a',
      clothingShadow: '#09090b',
      accent: '#7e22ce',
    },
    moves: [
      {
        id: 'FLEURS_DU_MAL',
        name: 'Fleurs du Mal',
        tag: 'HEAVY',
        poemTitle: 'Les Fleurs du Mal',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Là, tout n'est qu'ordre et beauté,", "Luxe, calme et volupté."],
        progressiveStanzas: [["Mon enfant, ma sœur,", "Songe à la douceur"], ["Là, tout n'est qu'ordre et beauté,", "Luxe, calme et volupté."], ["Ô Mort, vieux capitaine, il est temps! levons l'ancre!", "Ce pays nous ennuie, ô Mort! Appareillons!"], ["Plonger au fond du gouffre, Enfer ou Ciel, qu'importe?", "Au fond de l'Inconnu pour trouver du nouveau!"]],
        affinity: 'AUTUMN',
      },
      {
        id: 'SPLEEN_ET_IDEAL',
        name: 'Spleen et Idéal',
        tag: 'DEBUFF',
        poemTitle: "Spleen",
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: ["Quand le ciel bas et lourd pèse comme un couvercle", "Sur l'esprit gémissant en proie aux longs ennuis,"],
        progressiveStanzas: [["Quand le ciel bas et lourd pèse comme un couvercle", "Sur l'esprit gémissant en proie aux longs ennuis,"], ["Et que de l'horizon embrassant tout le cercle", "Il nous verse un jour noir plus triste que les nuits;"], ["Quand la terre est changée en un cachot humide,", "Où l'Espérance, comme une chauve-souris,"], ["— Et de longs corbillards, sans tambours ni musique,", "Défilent lentement dans mon âme;"]],
        affinity: 'AUTUMN',
      },
      {
        id: 'ALBATROSS_WING',
        name: 'Albatross Wing',
        tag: 'LIGHT',
        poemTitle: "L'Albatros",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["Le Poète est semblable au prince des nuées", "Qui hante la tempête et se rit de l'archer;"],
        progressiveStanzas: [["Souvent, pour s'amuser, les hommes d'équipage", "Prennent des albatros, vastes oiseaux des mers,"], ["À peine les ont-ils déposés sur les planches,", "Que ces rois de l'azur, maladroits et honteux,"], ["Le Poète est semblable au prince des nuées", "Qui hante la tempête et se rit de l'archer;"], ["Exilé sur le sol au milieu des huées,", "Ses ailes de géant l'empêchent de marcher."]],
        affinity: 'AUTUMN',
      },
      {
        id: 'PARISIAN_NOCTURNE',
        name: 'Parisian Nocturne',
        tag: 'STATUS',
        poemTitle: 'Tableaux Parisiens',
        effectType: 'STATUS',
        maxReadings: BATTLE_CONFIG.statusReadings,
        powerLabel: 'STATUS',
        descriptionShort: 'STATUS: Lost for words — target skips turn (2 readings).',
        stanzas: ["Fourmillante cité, cité pleine de rêves,", "Où le spectre en plein jour raccroche le passant!"],
        progressiveStanzas: [["Fourmillante cité, cité pleine de rêves,", "Où le spectre en plein jour raccroche le passant!"], ["Mystères partout coulent comme des sèves", "Dans les canaux étroits du colosse puissant."], ["Tu le connais, lecteur, ce monstre délicat,", "— Hypocrite lecteur, — mon semblable, — mon frère!"], ["Voici le soir charmant, ami du criminel;", "Il vient comme un complice, à pas de loup;"]],
        affinity: 'AUTUMN',
      },
    ],
  },

  // ==========================================================================
  // CHAPTER IV: WINTER (160 HP)
  // 13. Robert Frost, 14. Emily Dickinson, 15. Edgar Allan Poe, 16. Sylvia Plath
  // ==========================================================================

  // 13. Robert Frost (Winter) - 160 HP
  {
    id: 'FROST',
    name: 'Robert Frost',
    title: 'The New England Realist',
    lifespan: '1874–1963',
    birthplace: 'San Francisco, California',
    movement: 'Pastoral / Realist',
    season: 'WINTER',
    affinity: 'WINTER',
    tier: 4,
    chapter: 4,
    chapterName: 'Chapter IV: Winter',
    locationDescription: 'Birch Woods in the Snow X:48, Y:43',
    worldCoords: { x: 48, y: 43 },
    fightingStyle: 'Pastoral Fortitude & Glacial Stride',
    tacticalAdvice: 'Applies Lost for words with Stopping By Woods and boosts damage with Mending Wall.',
    defaultArenaId: 'SNOWY_WOODS_AT_DUSK',
    bio: 'Four-time Pulitzer winner celebrated for realistic depictions of rural New England and philosophical nature verse.',
    quote: 'Two roads diverged in a wood, and I— / I took the one less traveled by.',
    dialogue: {
      intro: 'Two roads diverged in a yellow wood.',
      preFight: 'The woods are lovely, dark and deep.',
      midFight: "The woods are lovely, dark and deep, and this match isn't over yet.",
      escaped: 'I have promises to keep, and miles to go before I sleep.',
      captured: 'You took the less-traveled line, and that has made all the difference.',
      lose: 'You took the less-traveled line, and that has made all the difference.',
    },
    preBattleDialogue: [
      '“The woods are lovely, dark and deep.”',
      '“From what I’ve tasted of desire, I hold with those who favor fire.”',
    ],
    sourceNote: 'Alludes to “The Road Not Taken” and “Stopping by Woods”.',
    hp: BATTLE_CONFIG.healthByRegion.WINTER,
    atk: 50,
    def: 59,
    spd: 46,
    spriteAssetKey: 'poet_robert_frost',
    primaryColor: '#16a34a',
    secondaryColor: '#4ade80',
    accentColor: '#3b82f6',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#b45309',
      skinHighlight: '#ffedd5',
      hair: '#e2e8f0',
      hairHighlight: '#ffffff',
      hairShadow: '#94a3b8',
      clothing: '#14532d',
      clothingHighlight: '#166534',
      clothingShadow: '#052e16',
      accent: '#78350f',
    },
    moves: [
      {
        id: 'ROAD_NOT_TAKEN',
        name: 'Road Not Taken',
        tag: 'LIGHT',
        poemTitle: 'The Road Not Taken',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          'Two roads diverged in a yellow wood,',
          'And I took the one less traveled by.',
        ],
        progressiveStanzas: [
          ['Two roads diverged in a yellow wood,', 'And sorry I could not travel both and be one traveler, long I stood.'],
          ['Then took the other, as just as fair,', 'And having perhaps the better claim, because it was grassy and wanted wear.'],
          ['And both that morning equally lay', 'In leaves no step had trodden black. Oh, I kept the first for another day!'],
          ['Two roads diverged in a wood, and I—', 'I took the one less traveled by, and that has made all the difference.'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'STOPPING_BY_WOODS',
        name: 'Stopping By Woods',
        tag: 'DEBUFF',
        poemTitle: 'Stopping by Woods on a Snowy Evening',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: [
          'The woods are lovely, dark and deep,',
          'And miles to go before I sleep.',
        ],
        progressiveStanzas: [
          ['Whose woods these are I think I know.', 'His house is in the village though; he will not see me stopping here.'],
          ['My little horse must think it queer', 'To stop without a farmhouse near between the woods and frozen lake.'],
          ['He gives his harness bells a shake', 'To ask if there is some mistake. The only other sound’s the sweep of easy wind.'],
          ['The woods are lovely, dark and deep,', 'But I have promises to keep, and miles to go before I sleep.'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'FIRE_AND_ICE',
        name: 'Fire and Ice',
        tag: 'HEAVY',
        poemTitle: 'Fire and Ice',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Some say the world will end in fire,", "Some say in ice."],
        progressiveStanzas: [["Some say the world will end in fire,", "Some say in ice."], ["From what I’ve tasted of desire", "I hold with those who favor fire."], ["But if it had to perish twice,", "I think I know enough of hate"], ["To say that for destruction ice", "Is also great And would suffice."]],
        affinity: 'WINTER',
      },
      {
        id: 'MENDING_WALL',
        name: 'Mending Wall',
        tag: 'BUFF',
        poemTitle: 'Mending Wall',
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: [
          'Good fences make good neighbors.',
          'Something there is that doesn’t love a wall.',
        ],
        progressiveStanzas: [
          ['Something there is that doesn’t love a wall,', 'That sends the frozen-ground-swell under it.'],
          ['We keep the wall between us as we go.', 'To each the boulders that have fallen to each.'],
          ['Before I built a wall I’d ask to know', 'What I was walling in or walling out.'],
          ['He will not go behind his father’s saying,', 'And he says again: “Good fences make good neighbors.”'],
        ],
        affinity: 'WINTER',
      },
    ],
  },

  // 14. Emily Dickinson (Winter) - 160 HP
  {
    id: 'DICKINSON',
    name: 'Emily Dickinson',
    title: 'The Belle of Amherst',
    lifespan: '1830–1886',
    birthplace: 'Amherst, Massachusetts',
    movement: 'Lyrical Solitude / Transcendental',
    season: 'WINTER',
    affinity: 'WINTER',
    tier: 4,
    chapter: 4,
    chapterName: 'Chapter IV: Winter',
    locationDescription: 'Dickinson’s Walled Garden X:13, Y:18',
    worldCoords: { x: 13, y: 18 },
    fightingStyle: 'Slant Verse & Defensive Sanctuary',
    tacticalAdvice: 'Recovers HP with Hope Feathers and strikes with Twice Closed before casting Death Carriage.',
    defaultArenaId: 'AMHERST_SUNLIT_SOLARIUM',
    bio: 'One of America’s most profound poets, whose dashed rhythms and slant rhymes contemplated death, eternity, and hope.',
    quote: 'Hope is the thing with feathers that perches in the soul.',
    dialogue: {
      intro: 'You can stay there. Emily. No closer.',
      preFight: "I'm nobody! Who are you?",
      midFight: "You startle me. I had not thought you would.",
      escaped: 'Parting is all we know of heaven.',
      captured: "You found the word. I shall bring my little books. They are tied with string.",
      lose: "You found the word. I shall bring my little books. They are tied with string.",
    },
    preBattleDialogue: [
      '“I’m nobody! Who are you?”',
      '“Because I could not stop for Death, he kindly stopped for me.”',
    ],
    sourceNote: 'Quotes the poems as first printed (1890, 1891, 1896). Later editions are in copyright.',
    hp: BATTLE_CONFIG.healthByRegion.WINTER,
    atk: 50,
    def: 58,
    spd: 52,
    spriteAssetKey: 'poet_emily_dickinson',
    primaryColor: '#0284c7',
    secondaryColor: '#38bdf8',
    accentColor: '#f59e0b',
    portraitPalette: {
      skin: '#fde68a',
      skinShadow: '#d97706',
      skinHighlight: '#fef3c7',
      hair: '#291a10',
      hairHighlight: '#5c3d2e',
      hairShadow: '#150d08',
      clothing: '#1e293b',
      clothingHighlight: '#334155',
      clothingShadow: '#0f172a',
      accent: '#f8fafc',
    },
    moves: [
      {
        id: 'SLANT_STRIKE',
        name: "Twice Closed",
        tag: 'HEAVY',
        poemTitle: "My life closed twice before its close",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Parting is all we know of heaven,", "And all we need of hell."],
        progressiveStanzas: [["My life closed twice before its close;", "It yet remains to see"], ["If Immortality unveil", "A third event to me,"], ["So huge, so hopeless to conceive,", "As these that twice befell."], ["Parting is all we know of heaven,", "And all we need of hell."]],
        affinity: 'WINTER',
      },
      {
        id: 'IM_NOBODY',
        name: "I'm Nobody",
        tag: 'LIGHT',
        poemTitle: "I'm nobody! Who are you?",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["I'm nobody! Who are you?", "Are you nobody, too?"],
        progressiveStanzas: [["I'm nobody! Who are you?", "Are you nobody, too?"], ["Then there's a pair of us — don't tell!", "They'd banish us, you know."], ["How dreary to be somebody!", "How public, like a frog"], ["To tell your name the livelong day", "To an admiring bog!"]],
        affinity: 'WINTER',
      },
      {
        id: 'HOPE_FEATHERS',
        name: 'Hope Feathers',
        tag: 'HEAL',
        poemTitle: 'Hope is the thing with feathers',
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: ["Hope is the thing with feathers", "That perches in the soul,"],
        progressiveStanzas: [["Hope is the thing with feathers", "That perches in the soul, And sings the tune without the words, And never stops at all,"], ["And sweetest in the gale is heard;", "And sore must be the storm That could abash the little bird That kept so many warm."], ["I've heard it in the chillest land,", "And on the strangest sea;"], ["Yet, never, in extremity,", "It asked a crumb of me."]],
        affinity: 'WINTER',
      },
      {
        id: 'DEATH_CARRIAGE',
        name: 'Death Carriage',
        tag: 'STATUS',
        poemTitle: 'Because I could not stop for Death',
        effectType: 'STATUS',
        maxReadings: BATTLE_CONFIG.statusReadings,
        powerLabel: 'STATUS',
        descriptionShort: 'STATUS: Lost for words — target skips turn (2 readings).',
        stanzas: ["The carriage held but just ourselves", "And Immortality."],
        progressiveStanzas: [["Because I could not stop for Death,", "He kindly stopped for me; The carriage held but just ourselves And Immortality."], ["We slowly drove, he knew no haste,", "And I had put away My labor, and my leisure too, For his civility."], ["We passed the school where children played,", "Their lessons scarcely done; We passed the fields of gazing grain, We passed the setting sun."], ["Since then 't is centuries; but each", "Feels shorter than the day I first surmised the horses' heads Were toward eternity."]],
        affinity: 'WINTER',
      },
    ],
  },

  // 15. Edgar Allan Poe (Winter) - 160 HP
  {
    id: 'POE',
    name: 'Edgar Allan Poe',
    title: 'Master of the Macabre',
    lifespan: '1809–1849',
    birthplace: 'Boston, Massachusetts',
    movement: 'Gothic / Macabre',
    season: 'WINTER',
    affinity: 'WINTER',
    tier: 4,
    chapter: 4,
    chapterName: 'Chapter IV: Winter',
    locationDescription: 'The Crypt / Mausoleum X:13, Y:44',
    worldCoords: { x: 13, y: 44 },
    fightingStyle: 'Gothic Melancholy & Disruptive Curses',
    tacticalAdvice: 'Applies Lost for words with The Bells and debuffs with Annabel Sea before striking with Raven’s Shadow.',
    defaultArenaId: 'GOTHIC_RAVEN_STUDY',
    bio: 'Pioneer of American Gothic verse whose rhythmic musical terror and melancholic themes transformed dark literature.',
    quote: 'Deep into that darkness peering, long I stood there wondering, fearing.',
    dialogue: {
      intro: 'Quietly, please.',
      preFight: 'Once upon a midnight dreary.',
      midFight: "Hush. Do you hear it? Under the boards.",
      escaped: 'Deep into that darkness peering, long I stood there wondering, fearing.',
      captured: 'Nevermore shall I doubt your craft. The raven and I are at your service.',
      lose: 'Nevermore shall I doubt your craft. The raven and I are at your service.',
    },
    preBattleDialogue: [
      '“Once upon a midnight dreary.”',
      '“Prophet! said I, thing of evil! prophet still, if bird or devil!”',
    ],
    sourceNote: 'Alludes to “The Raven” and “The Bells”.',
    hp: BATTLE_CONFIG.healthByRegion.WINTER,
    atk: 57,
    def: 48,
    spd: 52,
    spriteAssetKey: 'poet_edgar_allan_poe',
    primaryColor: '#701a75',
    secondaryColor: '#c084fc',
    accentColor: '#e11d48',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#c2410c',
      skinHighlight: '#fef3c7',
      hair: '#18181b',
      hairHighlight: '#3f3f46',
      hairShadow: '#09090b',
      clothing: '#09090b',
      clothingHighlight: '#27272a',
      clothingShadow: '#000000',
      accent: '#6b21a8',
    },
    moves: [
      {
        id: 'RAVENS_SHADOW',
        name: 'Raven’s Shadow',
        tag: 'HEAVY',
        poemTitle: 'The Raven',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: [
          'Quoth the Raven: “Nevermore!”',
          'And my soul from out that shadow shall be lifted nevermore.',
        ],
        progressiveStanzas: [
          ['Once upon a midnight dreary, while I pondered, weak and weary,', 'Over many a quaint and curious volume of forgotten lore—'],
          ['Open here I flung the shutter, when, with many a flirt and flutter,', 'In there stepped a stately Raven of the saintly days of yore.'],
          ['Then this ebony bird beguiling my sad fancy into smiling,', 'Quoth the Raven: “Nevermore.”'],
          ['And my soul from out that shadow that lies floating on the floor', 'Shall be lifted — nevermore!'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'THE_BELLS',
        name: 'The Bells',
        tag: 'DEBUFF',
        poemTitle: 'The Bells',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: [
          'Hear the sledges with the bells—',
          'Silver bells!',
          'What a world of merriment their melody foretells!',
        ],
        progressiveStanzas: [
          ['Hear the sledges with the bells — silver bells!', 'What a world of merriment their melody foretells!'],
          ['Hear the mellow wedding bells — golden bells!', 'What a world of happiness their harmony foretells!'],
          ['Hear the loud alarum bells — brazen bells!', 'What a tale of terror, now, their turbulency tells!'],
          ['Hear the tolling of the bells — iron bells!', 'Keeping time, time, time, in a sort of Runic rhyme!'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'ANNABEL_SEA',
        name: 'Annabel Sea',
        tag: 'STATUS',
        poemTitle: 'Annabel Lee',
        effectType: 'STATUS',
        maxReadings: BATTLE_CONFIG.statusReadings,
        powerLabel: 'STATUS',
        descriptionShort: 'STATUS: Lost for words — target skips turn (2 readings).',
        stanzas: [
          'In a kingdom by the sea,',
          'And the stars never rise, but I feel the bright eyes.',
        ],
        progressiveStanzas: [
          ['It was many and many a year ago, in a kingdom by the sea,', 'That a maiden there lived whom you may know by the name of Annabel Lee.'],
          ['I was a child and she was a child, in this kingdom by the sea,', 'But we loved with a love that was more than love — I and my Annabel Lee.'],
          ['The angels, not half so happy in Heaven, went envying her and me—', 'Yes! that was the reason that the wind came out of the cloud by night.'],
          ['And so, all the night-tide, I lie down by the side', 'Of my darling — my darling — my life and my bride, in her tomb by the sounding sea.'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'DREAM_WITHIN',
        name: 'Dream Within',
        tag: 'LIGHT',
        poemTitle: 'A Dream Within a Dream',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          'All that we see or seem',
          'Is but a dream within a dream.',
        ],
        progressiveStanzas: [
          ['Take this kiss upon the brow! And, in parting from you now,', 'Thus much let me avow: you are not wrong, who deem that my days have been a dream.'],
          ['I stand amid the roar of a surf-tormented shore,', 'And I hold within my hand grains of the golden sand —'],
          ['How few! yet how they creep through my fingers to the deep,', 'While I weep — while I weep! O God! can I not grasp them with a tighter clasp?'],
          ['Is all that we see or seem', 'But a dream within a dream?'],
        ],
        affinity: 'WINTER',
      },
    ],
  },

  // 16. Sylvia Plath (Winter) - 160 HP
  {
    id: 'PLATH',
    name: 'Sylvia Plath',
    title: 'The Fierce Confessional',
    lifespan: '1932–1963',
    birthplace: 'Boston, Massachusetts',
    movement: 'Confessional',
    season: 'WINTER',
    affinity: 'WINTER',
    tier: 4,
    chapter: 4,
    chapterName: 'Chapter IV: Winter',
    locationDescription: 'Plath’s Kitchen Garden X:27, Y:40',
    worldCoords: { x: 27, y: 40 },
    fightingStyle: 'High-Impact Confessional & Phoenix Rebirth',
    tacticalAdvice: 'Strikes fiercely with Ember and debuffs enemy with The Glass.',
    defaultArenaId: 'MID_CENTURY_RAIN_STUDY',
    bio: 'Electrifying 20th-century poet whose intense verse channeled psychological fury, personal myth, and rebirth.',
    quote: '',
    dialogue: {
      intro: "Oh. Hi. I've been up since four, don't mind the cups.",
      preFight: "All right. Quickly, before the house wakes.",
      midFight: "No. Again. That wasn't it yet.",
      escaped: "I have to get back. The baby is awake.",
      captured: "That was clean work. Let me leave a note.",
      lose: "That was clean work. Let me leave a note.",
    },
    preBattleDialogue: ["All right. Quickly, before the house wakes.", "No. Again."],
    sourceNote: 'Her poems are in copyright; the duel lines are written in her voice, not quoted.',
    hp: BATTLE_CONFIG.healthByRegion.WINTER,
    atk: 60,
    def: 45,
    spd: 55,
    spriteAssetKey: 'poet_sylvia_plath',
    primaryColor: '#dc2626',
    secondaryColor: '#f87171',
    accentColor: '#f43f5e',
    portraitPalette: {
      skin: '#fff1f2',
      skinShadow: '#fda4af',
      skinHighlight: '#ffffff',
      hair: '#9f1239',
      hairHighlight: '#be123c',
      hairShadow: '#4c0519',
      clothing: '#881337',
      clothingHighlight: '#9f1239',
      clothingShadow: '#4c0519',
      accent: '#ef4444',
    },
    moves: [
      {
        id: 'RED_HAIR_RISING',
        name: "Ember",
        tag: 'HEAVY',
        poemTitle: "Ember",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Watch the ash. It is not finished.", "Something in it is still red."],
        progressiveStanzas: [["Watch the ash. It is not finished.", "Something in it is still red."], ["I am a magic trick you paid to see.", "Look closer. The wires are mine."], ["You thought you had the last of me,", "doctor, priest, cold gentleman."], ["I come up out of the grey in a hiss of sparks.", "Keep your hands off the coals."]],
        affinity: 'WINTER',
      },
      {
        id: 'ARIEL_ARROW',
        name: "Ride",
        tag: 'LIGHT',
        poemTitle: "Ride",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["Before light, the horse and I", "are one dark animal going downhill."],
        progressiveStanzas: [["Before light, the horse and I", "are one dark animal going downhill."], ["The hedges blur into green smoke.", "The hooves keep the time I cannot."], ["The wind takes my hair like a hand", "and I do not fight it."], ["Straight at the sun now,", "an arrow that has decided."]],
        affinity: 'WINTER',
      },
      {
        id: 'BLACK_SHOE',
        name: "Open Door",
        tag: 'BUFF',
        poemTitle: "Open Door",
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: ["I outgrew the house you built for me,", "every room with a lock on the outside."],
        progressiveStanzas: [["I outgrew the house you built for me,", "every room with a lock on the outside."], ["Your voice still comes down the stairs at night.", "I am learning not to answer."], ["I made you a statue so I could stop looking.", "Now I am breaking the statue."], ["There. The door is open.", "I walk out in my own shoes."]],
        affinity: 'WINTER',
      },
      {
        id: 'MIRROR_REFLECTION',
        name: "The Glass",
        tag: 'DEBUFF',
        poemTitle: "The Glass",
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: ["I tell you only what is there.", "I have never once been kind or cruel."],
        progressiveStanzas: [["I tell you only what is there.", "I have never once been kind or cruel."], ["You come to me in the morning with your questions.", "I give you back your face."], ["You turn to the candles, to the soft moon.", "They flatter. I wait."], ["Every year you lean a little closer,", "and every year I show you more."]],
        affinity: 'WINTER',
      },
    ],
  },

  // Henry David Thoreau (Winter) - 160 HP (The Hermitage Duelist)
  {
    id: 'THOREAU',
    name: 'Henry David Thoreau',
    title: 'The Walden Naturalist',
    lifespan: '1817–1862',
    birthplace: 'Concord, Massachusetts',
    movement: 'Transcendental / Solitude',
    season: 'WINTER',
    affinity: 'WINTER',
    tier: 4,
    chapter: 4,
    chapterName: 'Chapter IV: Winter',
    locationDescription: 'The Hermitage in the Treeline X:6, Y:8',
    worldCoords: { x: 6, y: 8 },
    fightingStyle: 'Deliberate Living & Unyielding Simplicity',
    tacticalAdvice: 'The Hermitage duelist. Strikes with Walden Solitude and debuffs with Simplify.',
    defaultArenaId: 'SNOWY_WOODS_AT_DUSK',
    bio: 'Author of Walden and Civil Disobedience who retreated to the woods to live deliberately and confront the essential facts of life.',
    quote: 'I went to the woods because I wished to live deliberately.',
    dialogue: {
      intro: 'I went to the woods because I wished to live deliberately.',
      preFight: 'Simplify, simplify!',
      midFight: "Only that day dawns to which we are awake. Again.",
      escaped: 'Time is but the stream I go a-fishing in.',
      captured: "I went to the woods to live deliberately; now I'll walk the rest of the peak with you.",
      lose: "I went to the woods to live deliberately; now I'll walk the rest of the peak with you.",
    },
    preBattleDialogue: ["“Simplify, simplify!”", "“Only that day dawns to which we are awake.”"],
    sourceNote: 'Alludes to Walden and Civil Disobedience.',
    hp: BATTLE_CONFIG.healthByRegion.WINTER,
    atk: 52,
    def: 56,
    spd: 48,
    spriteAssetKey: 'poet_robert_frost',
    primaryColor: '#166534',
    secondaryColor: '#4ade80',
    accentColor: '#ca8a04',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#b45309',
      skinHighlight: '#ffedd5',
      hair: '#451a03',
      hairHighlight: '#542c16',
      hairShadow: '#291409',
      clothing: '#166534',
      clothingHighlight: '#15803d',
      clothingShadow: '#14532d',
      accent: '#ca8a04',
    },
    moves: [
      {
        id: 'WALDEN_STRIKE',
        name: 'Walden Solitude',
        tag: 'HEAVY',
        poemTitle: 'Walden',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: [
          'I went to the woods because I wished to live deliberately,',
          'to front only the essential facts of life.',
        ],
        progressiveStanzas: [
          ['I went to the woods because I wished to live deliberately,', 'to front only the essential facts of life.'],
          ['And see if I could not learn what it had to teach,', 'and not, when I came to die, discover that I had not lived.'],
          ['I did not wish to live what was not life, living is so dear;', 'nor did I wish to practise resignation, unless it was quite necessary.'],
          ['I wanted to live deep and suck out all the marrow of life,', 'to drive life into a corner, and reduce it to its lowest terms.'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'SIMPLIFY_MIND',
        name: 'Simplify',
        tag: 'DEBUFF',
        poemTitle: 'Where I Lived, and What I Lived For',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: [
          'Our life is frittered away by detail.',
          'Simplify, simplify!',
        ],
        progressiveStanzas: [
          ['Our life is frittered away by detail.', 'An honest man has hardly need to count more than his ten fingers.'],
          ['Simplicity, simplicity, simplicity!', 'I say, let your affairs be as two or three, and not a hundred or a thousand.'],
          ['Instead of a million count half a dozen,', 'and keep your accounts on your thumb-nail.'],
          ['Simplify, simplify!', 'Instead of three meals a day, if it be necessary eat but one; instead of a hundred dishes, five.'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'QUIET_DESPERATION',
        name: 'Quiet Desperation',
        tag: 'BUFF',
        poemTitle: 'Economy',
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: [
          'The mass of men lead lives of quiet desperation.',
          'What is called resignation is confirmed desperation.',
        ],
        progressiveStanzas: [
          ['The mass of men lead lives of quiet desperation.', 'What is called resignation is confirmed desperation.'],
          ['From the desperate city you go into the desperate country,', 'and have to console yourself with the bravery of minks and muskrats.'],
          ['A stereotyped but unconscious despair is concealed', 'even under what are called the games and amusements of mankind.'],
          ['There is no play in them, for this comes after work.', 'Be not simply good, be good for something.'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'DELIBERATE_LIFE',
        name: 'Deliberate Living',
        tag: 'LIGHT',
        poemTitle: 'Walden',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          'I wanted to live deep and suck out all the marrow of life,',
          'to live so sturdily and Spartan-like.',
        ],
        progressiveStanzas: [
          ['Time is but the stream I go a-fishing in.', 'I drink at it; but while I drink I see the sandy bottom and detect how shallow it is.'],
          ['Its thin current slides away, but eternity remains.', 'I would drink deeper; fish in the sky, whose bottom is pebbly with stars.'],
          ['If a man does not keep pace with his companions,', 'perhaps it is because he hears a different drummer.'],
          ['Let him step to the music which he hears,', 'however measured or far away.'],
        ],
        affinity: 'WINTER',
      },
    ],
  },

  // ==========================================================================
  // CHAPTER V: THE GAUNTLET / SUMMIT (200 HP)
  // 17. Sappho (Spring), 18. Shakespeare (Summer), 19. Keats (Autumn), 20. Dante (Winter)
  // ==========================================================================

  // 17. Sappho (Summit / Spring) - 200 HP
  {
    id: 'SAPPHO',
    name: 'Sappho',
    title: 'The Tenth Muse',
    lifespan: 'c. 630 – c. 570 BCE',
    birthplace: 'Lesbos, Ancient Greece',
    movement: 'Classical Lyric',
    season: 'SPRING',
    affinity: 'SPRING',
    tier: 5,
    chapter: 5,
    chapterName: 'Chapter V: The Gauntlet',
    locationDescription: 'Sappho’s Cliff Northwest at Top Edge X:5, Y:2',
    worldCoords: { x: 5, y: 2 },
    fightingStyle: 'Aegean Lyric & Dazzling Cadence',
    tacticalAdvice: 'First trial of the Gauntlet. Uses Lost for words with Tremor of Love and deals swift Spring damage.',
    defaultArenaId: 'PERSIAN_MOSAIC_COURTYARD',
    bio: 'Revered in antiquity as the Tenth Muse, Sappho created intensely musical lyrics celebrating beauty and Aphrodite.',
    quote: 'Evening, thou that bringest all that bright morning scattered.',
    dialogue: {
      intro: "Sit by me. The evening star is nearly up.",
      preFight: '“Men I think will remember us even hereafter.”',
      midFight: 'Love shakes my heart like a mountain wind falling on the oaks!',
      escaped: "I do not know which way to turn. My mind is two.",
      captured: 'Men will remember us hereafter, and they will remember this song.',
      lose: 'Men will remember us hereafter, and they will remember this song.',
    },
    preBattleDialogue: [
      '“Men I think will remember us even hereafter.”',
      '“Men I think will remember us even hereafter.”',
    ],
    sourceNote: 'Quotes H. T. Wharton’s literal translation (1885).',
    hp: BATTLE_CONFIG.healthByRegion.SUMMIT,
    atk: 56,
    def: 52,
    spd: 58,
    spriteAssetKey: 'poet_sappho',
    primaryColor: '#7c3aed',
    secondaryColor: '#a78bfa',
    accentColor: '#ec4899',
    portraitPalette: {
      skin: '#fef08a',
      skinShadow: '#d97706',
      skinHighlight: '#fffbeb',
      hair: '#b45309',
      hairHighlight: '#fde047',
      hairShadow: '#78350f',
      clothing: '#6d28d9',
      clothingHighlight: '#7c3aed',
      clothingShadow: '#4c1d95',
      accent: '#eab308',
      hat: '#ca8a04',
    },
    moves: [
      {
        id: 'TENTH_MUSE_LYRE',
        name: "Remembered",
        tag: 'HEAVY',
        poemTitle: "Fragments",
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: ["Men I think", "will remember us even hereafter."],
        progressiveStanzas: [["Men I think", "will remember us even hereafter."], ["The stars about the fair moon in their turn hide their bright face", "when she at about her full lights up all earth with silver."], ["Now Eros shakes my soul,", "a wind on the mountain falling on the oaks."], ["Men I think", "will remember us even hereafter."]],
        affinity: 'SPRING',
      },
      {
        id: 'GOLDEN_SANDAL',
        name: "Spring's Messenger",
        tag: 'LIGHT',
        poemTitle: "Fragments",
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: ["Spring's messenger,", "the sweet-voiced nightingale."],
        progressiveStanzas: [["Spring's messenger,", "the sweet-voiced nightingale."], ["I know not what to do;", "my mind is divided."], ["Now Eros shakes my soul,", "a wind on the mountain falling on the oaks."], ["Spring's messenger,", "the sweet-voiced nightingale."]],
        affinity: 'SPRING',
      },
      {
        id: 'APHRODITE_HYMN',
        name: 'Aphrodite Hymn',
        tag: 'BUFF',
        poemTitle: 'Ode to Aphrodite',
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: ["Immortal Aphrodite of the broidered throne, daughter of Zeus, weaver of wiles,", "I pray thee break not my spirit with anguish and distress, O Queen."],
        progressiveStanzas: [["Immortal Aphrodite of the broidered throne, daughter of Zeus, weaver of wiles,", "I pray thee break not my spirit with anguish and distress, O Queen."], ["But come hither, if ever before thou didst hear my voice afar, and listen,", "and leaving thy father's golden house camest with chariot yoked,"], ["and fair fleet sparrows drew thee, flapping fast their wings around the dark earth,", "from heaven through mid sky."], ["Come, I pray thee, now too, and release me from cruel cares;", "and all that my heart desires to accomplish, accomplish thou, and be thyself my ally."]],
        affinity: 'SPRING',
      },
      {
        id: 'TREMOR_OF_LOVE',
        name: 'Tremor of Love',
        tag: 'DEBUFF',
        poemTitle: "Fragment 2",
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: ["straightway a subtle fire has run under my skin,", "with my eyes I have no sight, my ears ring,"],
        progressiveStanzas: [["That man seems to me peer of gods, who sits in thy presence,", "and hears close to him thy sweet speech and lovely laughter;"], ["For when I see thee but a little, I have no utterance left,", "my tongue is broken down, and straightway a subtle fire has run under my skin,"], ["with my eyes I have no sight, my ears ring, sweat pours down,", "and a trembling seizes all my body;"], ["I am paler than grass,", "and seem in my madness little better than one dead."]],
        affinity: 'SPRING',
      },
    ],
  },

  // 18. William Shakespeare (Summit / Summer) - 200 HP
  {
    id: 'SHAKESPEARE',
    name: 'William Shakespeare',
    title: 'The Immortal Bard',
    lifespan: '1564–1616',
    birthplace: 'Stratford-upon-Avon, England',
    movement: 'Renaissance Drama',
    season: 'SUMMER',
    affinity: 'SUMMER',
    tier: 5,
    chapter: 5,
    chapterName: 'Chapter V: The Gauntlet',
    locationDescription: 'Shakespeare’s Stage at Citadel X:26, Y:4',
    worldCoords: { x: 26, y: 4 },
    fightingStyle: 'Dramatic Soliloquy & Iambic Perfection',
    tacticalAdvice: 'Second trial of the Gauntlet. Boosts stats with Summer’s Day and deals devastating Summer damage.',
    defaultArenaId: 'GLOBE_THEATRE_STAGE',
    bio: 'The greatest dramatist and sonneteer in the English language, whose mastery of iambic pentameter shaped world literature.',
    quote: 'Shall I compare thee to a summer’s day?',
    dialogue: {
      intro: "Good morrow. Thou hast the look of one who would be at it.",
      preFight: '"Shall I compare thee to a summer\'s day?"',
      midFight: 'Rough winds do shake the darling buds of May!',
      escaped: '"Exit, pursued by a bear."',
      captured: '"So long as men can breathe or eyes can see, so long lives this, and this gives life to thee."',
      lose: '"Exit, pursued by a bear."',
    },
    preBattleDialogue: [
      '"Shall I compare thee to a summer\'s day?"',
      '"Shall I compare thee to a summer\'s day?"',
    ],
    sourceNote: 'Alludes to Sonnet 18 and As You Like It.',
    hp: BATTLE_CONFIG.healthByRegion.SUMMIT,
    atk: 58,
    def: 53,
    spd: 52,
    spriteAssetKey: 'poet_william_shakespeare',
    primaryColor: '#ca8a04',
    secondaryColor: '#fde047',
    accentColor: '#854d0e',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#c2410c',
      skinHighlight: '#ffedd5',
      hair: '#2c150c',
      hairHighlight: '#4a2516',
      hairShadow: '#1a0c07',
      clothing: '#6e141e',
      clothingHighlight: '#8f1c29',
      clothingShadow: '#380b10',
      accent: '#fbbf24',
    },
    moves: [
      {
        id: 'SUMMERS_DAY',
        name: 'Summer’s Day',
        tag: 'BUFF',
        poemTitle: 'Sonnet 18',
        effectType: 'BUFF',
        maxReadings: BATTLE_CONFIG.buffReadings,
        powerLabel: 'BUFF x1.35',
        descriptionShort: 'BUFF: Damage x1.35 for 3 turns (2 readings).',
        stanzas: [
          'Shall I compare thee to a summer’s day?',
          'Thou art more lovely and more temperate.',
        ],
        progressiveStanzas: [
          ['Shall I compare thee to a summer’s day?', 'Thou art more lovely and more temperate.'],
          ['Rough winds do shake the darling buds of May,', 'And summer’s lease hath all too short a date.'],
          ['Sometime too hot the eye of heaven shines,', 'And often is his gold complexion dimm’d.'],
          ['So long as men can breathe or eyes can see,', 'So long lives this, and this gives life to thee.'],
        ],
        affinity: 'SUMMER',
      },
      {
        id: 'ROUGH_WINDS',
        name: 'Rough Winds',
        tag: 'LIGHT',
        poemTitle: 'Sonnet 18',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          'Rough winds do shake the darling buds of May,',
          'And summer’s lease hath all too short a date.',
        ],
        progressiveStanzas: [
          ['Rough winds do shake the darling buds of May,', 'And summer’s lease hath all too short a date.'],
          ['And every fair from fair sometime declines,', 'By chance, or nature’s changing course, untrimm’d.'],
          ['But thy eternal summer shall not fade,', 'Nor lose possession of that fair thou ow’st.'],
          ['Nor shall death brag thou wander’st in his shade,', 'When in eternal lines to time thou grow’st.'],
        ],
        affinity: 'SUMMER',
      },
      {
        id: 'WOODEN_O_DRAMA',
        name: 'Wooden O Drama',
        tag: 'DEBUFF',
        poemTitle: 'Henry V',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: [
          'Can this cockpit hold the vasty fields of France?',
          'Or may we cram within this wooden O the very casques?',
        ],
        progressiveStanzas: [
          ['O for a Muse of fire, that would ascend', 'The brightest heaven of invention!'],
          ['A kingdom for a stage, princes to act', 'And monarchs to behold the swelling scene!'],
          ['Can this cockpit hold the vasty fields of France?', 'Or may we cram within this wooden O the very casques?'],
          ['Piece out our imperfections with your thoughts;', 'Into a thousand parts divide one man, and make imaginary puissance.'],
        ],
        affinity: 'SUMMER',
      },
      {
        id: 'BARE_RUIND_CHOIRS',
        name: 'Bare Ruin’d Choirs',
        tag: 'HEAVY',
        poemTitle: 'Sonnet 73',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: [
          'Bare ruin’d choirs, where late the sweet birds sang.',
          'In me thou see’st the glowing of such fire.',
        ],
        progressiveStanzas: [
          ['That time of year thou mayst in me behold', 'When yellow leaves, or none, or few, do hang upon those boughs.'],
          ['Bare ruin’d choirs, where late the sweet birds sang.', 'In me thou see’st the twilight of such day as after sunset fadeth in the west.'],
          ['In me thou see’st the glowing of such fire', 'That on the ashes of his youth doth lie, as the death-bed whereon it must expire.'],
          ['This thou perceiv’st, which makes thy love more strong,', 'To love that well which thou must leave ere long.'],
        ],
        affinity: 'SUMMER',
      },
    ],
  },

  // 19. John Keats (Summit / Autumn) - 200 HP
  {
    id: 'KEATS',
    name: 'John Keats',
    title: 'The Young Romantic of Hampstead',
    lifespan: '1795–1821',
    birthplace: 'London, England / Rome, Italy',
    movement: 'Romantic Ode',
    season: 'AUTUMN',
    affinity: 'AUTUMN',
    tier: 5,
    chapter: 5,
    chapterName: 'Chapter V: The Gauntlet',
    locationDescription: 'Keats’s Rented Room at Citadel Stairs X:25, Y:14',
    worldCoords: { x: 25, y: 14 },
    fightingStyle: 'Negative Capability & Autumn Opulence',
    tacticalAdvice: 'Third trial of the Gauntlet. Heals with Season of Mists and pierces defenses with Nightingale Wing.',
    defaultArenaId: 'GOLDEN_RISING_SUN_SANCTUARY',
    bio: 'One of the greatest lyric poets in history who penned the immortal odes to a Nightingale, Grecian Urn, and Autumn in Hampstead before dying at 25.',
    quote: 'Beauty is truth, truth beauty.',
    dialogue: {
      intro: "Forgive me, I tire quickly. Sit by me.",
      preFight: '"Beauty is truth, truth beauty."',
      midFight: "Go on. I have not much breath, but I am listening.",
      escaped: '"Was it a vision, or a waking dream? Fled is that music."',
      captured: '"Here lies one whose name was writ in water."',
      lose: '"Was it a vision, or a waking dream? Fled is that music."',
    },
    preBattleDialogue: [
      '“Beauty is truth, truth beauty.”',
      '“Beauty is truth, truth beauty.”',
    ],
    sourceNote: 'Alludes to “Ode to a Nightingale” and “Ode on a Grecian Urn”.',
    hp: BATTLE_CONFIG.healthByRegion.SUMMIT,
    atk: 56,
    def: 52,
    spd: 54,
    spriteAssetKey: 'poet_john_keats',
    primaryColor: '#9333ea',
    secondaryColor: '#a855f7',
    accentColor: '#f59e0b',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#b45309',
      skinHighlight: '#ffedd5',
      hair: '#78350f',
      hairHighlight: '#b45309',
      hairShadow: '#451a03',
      clothing: '#581c87',
      clothingHighlight: '#7e22ce',
      clothingShadow: '#3b0764',
      accent: '#fbbf24',
    },
    moves: [
      {
        id: 'NIGHTINGALE_WING',
        name: 'Nightingale Wing',
        tag: 'HEAVY',
        poemTitle: 'Ode to a Nightingale',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: [
          'Away! away! for I will fly to thee,',
          'Not charioted by Bacchus and his pards,',
          'But on the viewless wings of Poesy.',
        ],
        progressiveStanzas: [
          ['My heart aches, and a drowsy numbness pains', 'My sense, as though of hemlock I had drunk.'],
          ['O, for a draught of vintage! that hath been', 'Cool’d a long age in the deep-delved earth, tasting of Flora and the country green.'],
          ['Away! away! for I will fly to thee,', 'Not charioted by Bacchus and his pards, but on the viewless wings of Poesy.'],
          ['Thou wast not born for death, immortal Bird!', 'No hungry generations tread thee down; the voice I hear this passing night was heard in ancient days.'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'BRIGHT_STAR',
        name: 'Bright Star',
        tag: 'LIGHT',
        poemTitle: 'Bright Star',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          'Bright star, would I were stedfast as thou art—',
          'Not in lone splendour hung aloft the night.',
        ],
        progressiveStanzas: [
          ['Bright star, would I were stedfast as thou art—', 'Not in lone splendour hung aloft the night;'],
          ['Watching, with eternal lids apart,', 'Like nature’s patient, sleepless Eremite,'],
          ['The moving waters at their priestlike task', 'Of pure ablution round earth’s human shores,'],
          ['Pillow’d upon my fair love’s ripening breast,', 'To feel for ever its soft fall and swell, and so live ever—or else swoon to death.'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'GRECIAN_URN',
        name: 'Grecian Urn',
        tag: 'STATUS',
        poemTitle: 'Ode on a Grecian Urn',
        effectType: 'STATUS',
        maxReadings: BATTLE_CONFIG.statusReadings,
        powerLabel: 'STATUS',
        descriptionShort: 'STATUS: Lost for words — target skips turn (2 readings).',
        stanzas: [
          'Thou still unravish’d bride of quietness,',
          'Thou foster-child of silence and slow time.',
        ],
        progressiveStanzas: [
          ['Thou still unravish’d bride of quietness,', 'Thou foster-child of silence and slow time.'],
          ['Heard melodies are sweet, but those unheard', 'Are sweeter; therefore, ye soft pipes, play on.'],
          ['Ah, happy, happy boughs! that cannot shed', 'Your leaves, nor ever bid the Spring adieu.'],
          ['“Beauty is truth, truth beauty,”—that is all', 'Ye know on earth, and all ye need to know.'],
        ],
        affinity: 'AUTUMN',
      },
      {
        id: 'ENDYMION_JOY',
        name: 'Endymion Joy',
        tag: 'HEAL',
        poemTitle: 'Endymion',
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: [
          'A thing of beauty is a joy for ever:',
          'Its loveliness increases; it will never pass into nothingness.',
        ],
        progressiveStanzas: [
          ['A thing of beauty is a joy for ever:', 'Its loveliness increases; it will never pass into nothingness.'],
          ['But still will keep a bower quiet for us,', 'and a sleep full of sweet dreams, and health, and quiet breathing.'],
          ['Therefore, on every morrow, are we wreathing', 'a flowery band to bind us to the earth.'],
          ['Some shape of beauty moves away the pall', 'from our dark spirits. Such the sun, the moon, trees old, and young.'],
        ],
        affinity: 'AUTUMN',
      },
    ],
  },

  // 20. Dante Alighieri (Summit / Winter) - 200 HP
  {
    id: 'DANTE',
    name: 'Dante Alighieri',
    title: 'The Florentine Pilgrim',
    lifespan: '1265–1321',
    birthplace: 'Florence, Italy',
    movement: 'Allegorical / Visionary',
    season: 'WINTER',
    affinity: 'WINTER',
    tier: 5,
    chapter: 5,
    chapterName: 'Chapter V: The Gauntlet',
    locationDescription: 'Dante’s Summit at Citadel Apex X:33, Y:3',
    worldCoords: { x: 33, y: 3 },
    fightingStyle: 'Infernal Terza Rima & Empyrean Radiance',
    tacticalAdvice: 'Final Sovereign Master of the Gauntlet. Weakens foe with Infernal Gate and unleashes Whirlwind Flame.',
    defaultArenaId: 'GLOBE_THEATRE_STAGE',
    bio: 'Supreme medieval visionary whose Divine Comedy traversed the nine circles of Inferno, terraces of Purgatorio, and starry spheres of Paradiso.',
    quote: 'The Love which moves the sun and the other stars.',
    dialogue: {
      intro: "Salve. Dante Alighieri, a Florentine by birth, not by character.",
      preFight: '\"Abandon all hope, you who enter here.\"',
      midFight: 'Here must all distrust be left behind; here all cowardice must end!',
      escaped: '\"In the middle of the journey of our life, I found myself in a dark wood.\"',
      captured: 'Thence we came forth to rebehold the stars. The laurel of Parnassus is yours.',
      lose: 'Thence we came forth to rebehold the stars. The laurel of Parnassus is yours.',
    },
    preBattleDialogue: [
      '\"Abandon all hope, you who enter here.\"',
      '\"Abandon all hope, you who enter here.\"',
    ],
    sourceNote: 'Quotes Longfellow’s translation (1867).',
    hp: BATTLE_CONFIG.healthByRegion.SUMMIT,
    atk: 60,
    def: 56,
    spd: 50,
    spriteAssetKey: 'poet_dante_alighieri',
    primaryColor: '#b91c1c',
    secondaryColor: '#ef4444',
    accentColor: '#f59e0b',
    portraitPalette: {
      skin: '#fed7aa',
      skinShadow: '#c2410c',
      skinHighlight: '#ffedd5',
      hair: '#292524',
      hairHighlight: '#44403c',
      hairShadow: '#1c1917',
      clothing: '#991b1b',
      clothingHighlight: '#b91c1c',
      clothingShadow: '#7f1d1d',
      accent: '#15803d',
      hat: '#b91c1c',
    },
    moves: [
      {
        id: 'DARK_WOOD',
        name: 'Dark Wood',
        tag: 'HEAVY',
        poemTitle: 'Inferno: Canto I',
        effectType: 'HEAVY',
        damage: BATTLE_CONFIG.heavyDamage,
        maxReadings: BATTLE_CONFIG.heavyReadings,
        powerLabel: '32 DMG',
        descriptionShort: 'HEAVY: 32 base damage (3 readings).',
        stanzas: [
          'Midway upon the journey of our life',
          'I found myself within a forest dark,',
          'For the straightforward pathway had been lost.',
        ],
        progressiveStanzas: [
          ['Midway upon the journey of our life', 'I found myself within a forest dark, for the straightforward pathway had been lost.'],
          ['Ah me! how hard a thing it is to say', 'What was this forest savage, rough, and stern, which in the very thought renews the fear.'],
          ['So bitter is it, death is little more;', 'But of the good to treat, which there I found, speak will I of the other things I saw.'],
          ['I cannot well repeat how there I entered,', 'So full was I of slumber at the moment in which I had abandoned the true way.'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'WHIRLWIND_FLAME',
        name: 'Whirlwind Flame',
        tag: 'LIGHT',
        poemTitle: 'Inferno: Canto V',
        effectType: 'LIGHT',
        damage: BATTLE_CONFIG.lightDamage,
        maxReadings: BATTLE_CONFIG.lightReadings,
        powerLabel: '18 DMG',
        descriptionShort: 'LIGHT: 18 base damage (6 readings).',
        stanzas: [
          'The infernal hurricane that never rests',
          'Drives on the spirits with its violent sweep.',
        ],
        progressiveStanzas: [
          ['The infernal hurricane that never rests', 'Hurtles the spirits onward in its rapine; whirling them round and smiting, it molests them.'],
          ['When they arrive before the precipice,', 'There are the shrieks, the plaints, and the laments, there they blaspheme the puissance divine.'],
          ['I understood that unto such a torment', 'The carnal malefactors were condemned, who reason subjugate to appetite.'],
          ['Love, that on gentle heart doth swiftly seize,', 'Seized this man for the person beautiful That was ta’en from me, and still the mode offends me.'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'INFERNAL_GATE',
        name: 'Infernal Gate',
        tag: 'DEBUFF',
        poemTitle: 'Inferno: Canto III',
        effectType: 'DEBUFF',
        maxReadings: BATTLE_CONFIG.debuffReadings,
        powerLabel: 'DEBUFF x0.7',
        descriptionShort: 'DEBUFF: Target damage x0.70 for 3 turns (2 readings).',
        stanzas: [
          'Through me the way into the suffering city,',
          'Abandon all hope, ye who enter here!',
        ],
        progressiveStanzas: [
          ['Through me the way is to the city dolent;', 'Through me the way is to eternal dole; through me the way among the people lost.'],
          ['Justice incited my sublime Creator;', 'Created me divine Omnipotence, the highest Wisdom and the primal Love.'],
          ['Before me there were no created things,', 'Only eterne, and I eternal last. All hope abandon, ye who enter in!'],
          ['These words in sombre colour I beheld', 'Written upon the summit of a gate; Whence I: “Their sense is, Master, hard to me!”'],
        ],
        affinity: 'WINTER',
      },
      {
        id: 'SUN_AND_STARS',
        name: 'Sun and Stars',
        tag: 'HEAL',
        poemTitle: 'Paradiso: Canto XXXIII',
        effectType: 'HEAL',
        healAmount: BATTLE_CONFIG.healAmount,
        maxReadings: BATTLE_CONFIG.healReadings,
        powerLabel: '+30% HP',
        descriptionShort: 'HEAL: Restores 30% Max HP (2 readings).',
        stanzas: ["Even as a wheel that equally is moved,", "The Love which moves the sun and the other stars."],
        progressiveStanzas: [["Here vigour failed the lofty fantasy:", "But now was turning my desire and will,"], ["Even as a wheel that equally is moved,", "The Love which moves the sun and the other stars."], ["O grace abundant, by which I presumed", "To fix my sight upon the Light Eternal, So that the seeing I consumed therein!"], ["Thence we came forth", "to rebehold the stars."]],
        affinity: 'WINTER',
      },
    ],
  },
];

// Signature traits that change how many readings a verse has (Neruda, Frost) are applied
// to the data once, here, so the duel, the Anthology and the simulator all read one number.
for (const poet of ALL_POETS) {
  for (const move of poet.moves) {
    const extra = traitExtraReadings(poet.id, move.effectType);
    if (extra > 0) {
      const before = move.maxReadings;
      move.maxReadings = before + extra;
      move.descriptionShort = move.descriptionShort.replace(`(${before} readings)`, `(${before + extra} readings)`);
    }
  }
}

export const getPoetById = (id: string): PoetData => {
  if (!id) return ALL_POETS[0];
  const norm = id.toUpperCase();
  const lower = id.toLowerCase();
  return (
    ALL_POETS.find(
      (p) =>
        p.id === id ||
        p.id.toUpperCase() === norm ||
        p.id.toLowerCase() === lower ||
        (norm === 'BAUDELAIRE' && (p.id === 'baudelaire' || p.id === 'BAUDELAIRE'))
    ) || ALL_POETS[0]
  );
};

export function getPoetCrossPairingDialogue(
  playerPoet: PoetData,
  opponentPoet: PoetData,
): string[] {
  // Uses authentic dialogue lines
  return [
    `“${opponentPoet.dialogue.preFight}”`,
    `“${playerPoet.dialogue.preFight}”`,
  ];
}

// Universal portrait drawing
export const drawPoetPortrait = (
  ctx: CanvasRenderingContext2D,
  poet: PoetData,
  x: number,
  y: number,
  size = 80,
  isBackSprite = false,
  imageAsset?: HTMLImageElement | null,
  facingLeft = false,
) => {
  ctx.save();
  if (imageAsset && imageAsset.complete && imageAsset.naturalWidth > 0) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const imgW = imageAsset.naturalWidth;
    const imgH = imageAsset.naturalHeight;
    const scale = Math.min(size / imgW, size / imgH);
    const drawW = Math.round(imgW * scale);
    const drawH = Math.round(imgH * scale);
    const drawX = Math.round(x + (size - drawW) / 2);
    const drawY = Math.round(y + (size - drawH) / 2);

    if (facingLeft || isBackSprite) {
      ctx.save();
      ctx.translate(drawX + drawW, drawY);
      ctx.scale(-1, 1);
      ctx.drawImage(imageAsset, 0, 0, drawW, drawH);
      ctx.restore();
    } else {
      ctx.drawImage(imageAsset, drawX, drawY, drawW, drawH);
    }
  } else {
    // Stylized colored silhouette with season emblem fallback
    ctx.fillStyle = poet.primaryColor;
    ctx.beginPath();
    ctx.roundRect(x, y, size, size, 8);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(SEASON_CONFIG[poet.season]?.symbol || '📜', x + size / 2, y + size / 2 + 8);
  }
  ctx.restore();
};

export function drawPoetArenaAtmosphere(
  ctx: CanvasRenderingContext2D,
  arena: PoetArenaStage,
  width: number,
  height: number,
  animTime: number,
) {
  // Ambient weather particles based on season/arena
  ctx.save();
  ctx.fillStyle = arena.themeColor;
  ctx.globalAlpha = 0.15;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

export function drawPoetArenaBackdrop(
  ctx: CanvasRenderingContext2D,
  arena: PoetArenaStage,
  width: number,
  height: number,
  animTime: number,
  customBgImage?: HTMLImageElement | null,
) {
  ctx.save();
  if (customBgImage && customBgImage.complete && customBgImage.naturalWidth > 0) {
    ctx.drawImage(customBgImage, 0, 0, width, height);
  } else {
    // Gradient sky
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, arena.themeColor);
    grad.addColorStop(1, '#09050d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }
  drawPoetArenaAtmosphere(ctx, arena, width, height, animTime);
  ctx.restore();
}
