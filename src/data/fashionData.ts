export interface ColourWheelHue {
  index: number;
  name: string;
  textileName: string;
  hex: string;
  temperature: 'warm' | 'cool';
  textLight: boolean;
}

export type CombinationId =
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'monochromatic'
  | 'split-complementary'
  | 'warm-cool';

export interface ColourCombinationRule {
  id: CombinationId;
  number: string;
  title: string;
  definition: string;
  promptExample: string;
  fashionEffect: string;
  indianCoutureNote: string;
}

export interface ReelScene {
  id: number;
  startSec: number;
  endSec: number;
  timeLabel: string;
  visualDirection: string;
  onScreenText: string;
  voiceoverLine: string;
  imagePath: string;
  imageAlt: string;
  swatchHexes: string[];
}

export interface RoyalPaletteSwatch {
  id: string;
  name: string;
  hex: string;
  textileOrigin: string;
  emotion: string;
  pairingSuggestion: string;
  lightText: boolean;
}

export interface SeriesEpisode {
  number: string;
  title: string;
  statusLabel: string;
  isCurrent: boolean;
  summary: string;
  reelHook: string;
  keyTopics: string[];
}

export const WHEEL_HUES: ColourWheelHue[] = [
  {
    index: 0,
    name: 'Red',
    textileName: 'Sindoor Crimson',
    hex: '#A82436',
    temperature: 'warm',
    textLight: true,
  },
  {
    index: 1,
    name: 'Red-Orange',
    textileName: 'Terracotta Kumkum',
    hex: '#C84B2A',
    temperature: 'warm',
    textLight: true,
  },
  {
    index: 2,
    name: 'Orange',
    textileName: 'Saffron Kesari',
    hex: '#D97228',
    temperature: 'warm',
    textLight: true,
  },
  {
    index: 3,
    name: 'Yellow-Orange',
    textileName: 'Marigold Haldi',
    hex: '#E29E2A',
    temperature: 'warm',
    textLight: false,
  },
  {
    index: 4,
    name: 'Yellow',
    textileName: 'Champa Gold',
    hex: '#DFBD36',
    temperature: 'warm',
    textLight: false,
  },
  {
    index: 5,
    name: 'Yellow-Green',
    textileName: 'Mehendi Olive',
    hex: '#7C9438',
    temperature: 'cool',
    textLight: true,
  },
  {
    index: 6,
    name: 'Green',
    textileName: 'Panna Emerald',
    hex: '#176B50',
    temperature: 'cool',
    textLight: true,
  },
  {
    index: 7,
    name: 'Blue-Green',
    textileName: 'Peacock Teal',
    hex: '#176A82',
    temperature: 'cool',
    textLight: true,
  },
  {
    index: 8,
    name: 'Blue',
    textileName: 'Neel Indigo',
    hex: '#224C86',
    temperature: 'cool',
    textLight: true,
  },
  {
    index: 9,
    name: 'Blue-Violet',
    textileName: 'Jamun Tanzanite',
    hex: '#4A3A82',
    temperature: 'cool',
    textLight: true,
  },
  {
    index: 10,
    name: 'Violet',
    textileName: 'Baingan Royal Purple',
    hex: '#6E2B6B',
    temperature: 'cool',
    textLight: true,
  },
  {
    index: 11,
    name: 'Red-Violet',
    textileName: 'Rani Pink',
    hex: '#C44275',
    temperature: 'warm',
    textLight: true,
  },
];

export const COLOUR_COMBINATIONS: ColourCombinationRule[] = [
  {
    id: 'complementary',
    number: '01',
    title: 'Complementary colours',
    definition: 'Opposite colours on the colour wheel.',
    promptExample: 'Purple + Yellow, Blue + Orange',
    fashionEffect: 'Creates contrast and visual drama.',
    indianCoutureNote:
      'Classic bridal contrast: Royal Maroon or Crimson paired with Emerald Panna zari borders draws instant ceremonial focus.',
  },
  {
    id: 'analogous',
    number: '02',
    title: 'Analogous colours',
    definition: 'Colours next to each other on the colour wheel.',
    promptExample: 'Red + Orange + Yellow',
    fashionEffect: 'Creates a harmonious look.',
    indianCoutureNote:
      'Rani Pink flowing into Saffron Orange and Haldi Marigold creates effortless sunset radiance across Banarasi pleats.',
  },
  {
    id: 'triadic',
    number: '03',
    title: 'Triadic colours',
    definition: 'Three colours evenly spaced on the colour wheel.',
    promptExample: 'Red + Yellow + Blue',
    fashionEffect: 'Creates a vibrant, balanced design.',
    indianCoutureNote:
      'Festive Rajasthani and Gujarati weaves balance three jewel primaries by giving one hue 60% dominance.',
  },
  {
    id: 'monochromatic',
    number: '04',
    title: 'Monochromatic colours',
    definition: 'Different shades, tints, and tones of one colour.',
    promptExample: 'Ivory + Beige + Champagne',
    fashionEffect: 'Creates a sophisticated luxury look.',
    indianCoutureNote:
      'Layered Ivory Chikankari, raw Tussar beige, and Antique Gold tissue evoke understated heirloom opulence.',
  },
  {
    id: 'split-complementary',
    number: '05',
    title: 'Split complementary colours',
    definition: 'One base colour and two colours beside its opposite.',
    promptExample: 'Blue + Yellow-orange + Red-orange',
    fashionEffect: 'Creates contrast with softer balance.',
    indianCoutureNote:
      'Peacock Blue silk accented with warm Marigold and Terracotta meenakari motifs feels regal yet poised.',
  },
  {
    id: 'warm-cool',
    number: '06',
    title: 'Warm and cool colours',
    definition: 'Warm: Red, Orange, Yellow. Cool: Blue, Green, Violet.',
    promptExample: 'Warm (Red, Orange, Yellow) vs Cool (Blue, Green, Violet)',
    fashionEffect: 'Helps create different moods.',
    indianCoutureNote:
      'Warm saffron and crimson energise daytime festivities; cool emerald and peacock blue bring calm evening poise.',
  },
];

export const REEL_SCENES: ReelScene[] = [
  {
    id: 1,
    startSec: 0,
    endSec: 4,
    timeLabel: '0–4s',
    visualDirection: 'Display colourful silk swatches',
    onScreenText: 'Colour is the language of fashion',
    voiceoverLine: 'Every colour tells a story.',
    imagePath: '/src/assets/images/reel_scene_1_silk_swatches_1795801585901.jpg',
    imageAlt: 'Colourful Indian Banarasi and Kanjeevaram silk swatches with gold zari borders',
    swatchHexes: ['#702333', '#176B50', '#176A82', '#C44275', '#F1E7D5'],
  },
  {
    id: 2,
    startSec: 4,
    endSec: 8,
    timeLabel: '4–8s',
    visualDirection: 'Show red and green fabrics',
    onScreenText: 'Complementary colours',
    voiceoverLine: 'Every combination creates an emotion.',
    imagePath: '/src/assets/images/reel_scene_2_complementary_1795801585554.jpg',
    imageAlt: 'Draped royal maroon red silk beside rich emerald green handloom silk',
    swatchHexes: ['#702333', '#176B50', '#C5A15B'],
  },
  {
    id: 3,
    startSec: 8,
    endSec: 12,
    timeLabel: '8–12s',
    visualDirection: 'Show pink, orange and yellow',
    onScreenText: 'Analogous colours',
    voiceoverLine: 'In fashion design, colour is not just decoration;',
    imagePath: '/src/assets/images/reel_scene_3_analogous_1795801586850.jpg',
    imageAlt: 'Flowing Indian silk saree in analogous pink, saffron orange, and marigold yellow',
    swatchHexes: ['#C44275', '#D97228', '#E29E2A'],
  },
  {
    id: 4,
    startSec: 12,
    endSec: 16,
    timeLabel: '12–16s',
    visualDirection: 'Show ivory, beige and gold',
    onScreenText: 'Monochromatic elegance',
    voiceoverLine: 'it is an art.',
    imagePath: '/src/assets/images/reel_scene_4_monochromatic_1795801587724.jpg',
    imageAlt: 'Layered monochromatic Indian silks in ivory, warm beige, and antique gold brocade',
    swatchHexes: ['#F1E7D5', '#D7C3A3', '#C5A15B'],
  },
  {
    id: 5,
    startSec: 16,
    endSec: 20,
    timeLabel: '16–20s',
    visualDirection: 'Show a beautiful Indian fabric moodboard',
    onScreenText: 'Master the art of colour',
    voiceoverLine: 'Discover the beauty of colour theory with LAKSHVIORAVASTRE.',
    imagePath: '/src/assets/images/reel_scene_5_moodboard_1795801587822.jpg',
    imageAlt: 'Indian royal fashion moodboard with silk swatches, antique gold trims, and sketches',
    swatchHexes: ['#702333', '#C5A15B', '#176B50', '#F1E7D5'],
  },
];

export const FULL_VOICEOVER_SCRIPT =
  'Every colour tells a story. Every combination creates an emotion. In fashion design, colour is not just decoration; it is an art. Discover the beauty of colour theory with LAKSHVIORAVASTRE.';

export const ROYAL_PALETTE: RoyalPaletteSwatch[] = [
  {
    id: 'royal-maroon',
    name: 'Royal Maroon',
    hex: '#702333',
    textileOrigin: 'Banarasi Katan & Bridal Velvet',
    emotion: 'Sovereign depth, auspicious devotion, ceremonial warmth',
    pairingSuggestion: 'Pairs dramatically with Emerald (#176B50) or illuminates Antique Gold zari.',
    lightText: true,
  },
  {
    id: 'antique-gold',
    name: 'Antique Gold',
    hex: '#C5A15B',
    textileOrigin: 'Pure Zari & Kora Tissue Brocade',
    emotion: 'Heirloom luminosity, architectural structure, royal heritage',
    pairingSuggestion: 'Acts as the unifying metallic bridge across jewel tones and Ivory.',
    lightText: false,
  },
  {
    id: 'emerald',
    name: 'Emerald',
    hex: '#176B50',
    textileOrigin: 'Panna Kanjeevaram & Meenakari Silk',
    emotion: 'Regal serenity, botanical vitality, timeless poise',
    pairingSuggestion: 'Forms a classic complementary contrast beside Royal Maroon.',
    lightText: true,
  },
  {
    id: 'peacock-blue',
    name: 'Peacock Blue',
    hex: '#176A82',
    textileOrigin: 'Mayur Chanderi & Jamdani Weave',
    emotion: 'Twilight depth, artistic confidence, jewel-toned calm',
    pairingSuggestion: 'Balances split-complementary marigold or glows against Antique Gold.',
    lightText: true,
  },
  {
    id: 'rani-pink',
    name: 'Rani Pink',
    hex: '#C44275',
    textileOrigin: 'Jaipuri Leheriya & Raw Silk',
    emotion: 'Celebratory joy, fearless femininity, vibrant festivity',
    pairingSuggestion: 'Flows in analogous harmony with saffron orange and warm gold.',
    lightText: true,
  },
  {
    id: 'ivory',
    name: 'Ivory',
    hex: '#F1E7D5',
    textileOrigin: 'Unbleached Mulberry & Chikankari Muslin',
    emotion: 'Pure restraint, breathable elegance, tactile luxury',
    pairingSuggestion: 'Anchors monochromatic palettes with beige, champagne, and gold.',
    lightText: false,
  },
];

export const SOCIAL_CAPTION = `COLOUR THEORY IN FASHION DESIGN

Colours have the power to transform a simple fabric into a masterpiece.

From complementary combinations to elegant monochromatic palettes, understanding colour is an essential part of fashion designing.

Discover the art behind every beautiful combination.

LAKSHVIORAVASTRE
The Art of Indian Elegance.`;

export const SOCIAL_HASHTAGS =
  '#ColourTheory #FashionDesign #FashionEducation #IndianTextiles #FabricDesign #ColourCombinations #FashionInspiration #Lakshvioravastre';

export const FASHION_SERIES_EPISODES: SeriesEpisode[] = [
  {
    number: '01',
    title: 'Colour Theory',
    statusLabel: 'Episode 01 · Featured Reel',
    isCurrent: true,
    summary:
      'How the six foundational colour relationships transform silk swatches into emotional narratives across Indian royal silhouettes.',
    reelHook: 'Every colour tells a story. Every combination creates an emotion.',
    keyTopics: ['Complementary & Analogous', 'Triadic & Split Balance', 'Monochromatic Luxury'],
  },
  {
    number: '02',
    title: 'Fabric Knowledge',
    statusLabel: 'Episode 02 · Upcoming',
    isCurrent: false,
    summary:
      'Understanding drape, sheen, yarn weight, and breathability across Katan silk, Chanderi tissue, Organza, and raw Tussar.',
    reelHook: 'Before a needle touches cloth, the weave decides how light will move.',
    keyTopics: ['Warp & Weft Density', 'Silk vs Muslin Drape', 'Light Reflection on Zari'],
  },
  {
    number: '03',
    title: 'Textile Techniques',
    statusLabel: 'Episode 03 · Upcoming',
    isCurrent: false,
    summary:
      'Inside heritage handloom ateliers: resist-dyed Ikat, Bandhani knots, Kadwa brocade, and Jamdani extra-weft weaving.',
    reelHook: 'One motif can take forty days on a pit loom before it is ever cut.',
    keyTopics: ['Kadwa Brocade', 'Double Ikat Precision', 'Bandhani Resist Dyeing'],
  },
  {
    number: '04',
    title: 'Embroidery',
    statusLabel: 'Episode 04 · Upcoming',
    isCurrent: false,
    summary:
      'Surface ornamentation as sculptural relief—comparing metallic Zardozi, delicate shadow-work Chikankari, Aari, and Gota Patti.',
    reelHook: 'Thread becomes architecture when gold wire meets handloom silk.',
    keyTopics: ['Zardozi & Dabka', 'Lucknowi Chikankari', 'Gota Patti Applique'],
  },
  {
    number: '05',
    title: 'Prints',
    statusLabel: 'Episode 05 · Upcoming',
    isCurrent: false,
    summary:
      'Natural mineral pigments, carved teakwood blocks, and hand-painted storytelling in Ajrakh, Bagru, and Srikalahasti Kalamkari.',
    reelHook: 'Earth, indigo, and carved wood stamp centuries of pattern onto cloth.',
    keyTopics: ['Ajrakh Double-Side Resist', 'Kalamkari Pen Art', 'Dabu Mud Block'],
  },
  {
    number: '06',
    title: 'Garment Construction',
    statusLabel: 'Episode 06 · Upcoming',
    isCurrent: false,
    summary:
      'Translating flat woven heritage panels into sculptural kalidar lehengas, tailored bandhgalas, and bias-cut contemporary drapes.',
    reelHook: 'A royal silhouette is geometry engineered to move with grace.',
    keyTopics: ['Kalidar Panel Geometry', 'Border Placement Logic', 'Couture Finishing'],
  },
];
