export interface FabricItem {
  id: string;
  name: string;
  category: 'curtains' | 'upholstery' | 'bedding' | 'sheers';
  brandHouse: 'Matlin House' | 'SJ Heritage' | 'Woven Shield+' | 'Oofy Modern';
  material: string;
  texture: string;
  rubCount?: string;
  translucency?: 'Sheer' | 'Semi-Sheer' | 'Blackout' | 'Light Filtering';
  description: string;
  colors: { name: string; hex: string }[];
  image: string;
  roomImage: string;
  tag?: string;
}

export interface BrandCollection {
  id: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  features: string[];
  swatchCount: string;
}

export interface ECatalogue {
  id: string;
  title: string;
  category: string;
  coverImage: string;
  pages: number;
  season: string;
  downloadUrl: string;
}

export const BRAND_COLLECTIONS: BrandCollection[] = [
  {
    id: 'matlin',
    name: 'Matlin House',
    tagline: 'Raw Textures & Organic Serenity',
    description: 'Inspired by raw Belgian flax and understated architectural silhouettes. Natural unbleached tones, heavyweight slub weaves, and fluid tactile drapery.',
    heroImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    features: ['100% Sustainable Linen', 'Natural Washed Finish', 'Breathing Thermal Weave'],
    swatchCount: '48 Variants'
  },
  {
    id: 'sj-heritage',
    name: 'SJ Heritage',
    tagline: 'Imperial Velvets & Royal Damasks',
    description: 'An ode to classical grandeur. Opulent cut-velvets, rich gold jacquards, and intricate brocades woven with heritage density for grand living spaces.',
    heroImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    features: ['High-Density Silk Velvets', 'Double-Dyed Luster', 'Bespoke Crest Brocades'],
    swatchCount: '64 Variants'
  },
  {
    id: 'woven-shield',
    name: 'Woven Shield+',
    tagline: 'Smart Performance & Stain Resistance',
    description: 'High-traffic performance textiles engineered with nano-barrier fibers. Impervious to wine, coffee, pet claws, and UV fading without sacrificing hand-feel.',
    heroImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    features: ['100,000+ Martindale Rubs', 'Spill & Repel Nano Shield', 'Hypoallergenic & Fire Retardant'],
    swatchCount: '72 Variants'
  },
  {
    id: 'oofy',
    name: 'Oofy Modern',
    tagline: 'Avant-Garde Patterns & Tactile Bouclé',
    description: 'Sculptural curves meet Parisian chic. Chunky bouclé curls, geometric 3D relief weaves, and expressive palettes for contemporary conversation pieces.',
    heroImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    features: ['Sculptural Bouclé Loops', 'High-Contrast Geometrics', 'Architectural Modernism'],
    swatchCount: '52 Variants'
  }
];

export const FABRICS_DATA: FabricItem[] = [
  {
    id: 'WW-CUR-01',
    name: 'Valetta Crushed Sheer',
    category: 'sheers',
    brandHouse: 'Matlin House',
    material: '85% French Flax, 15% Silk Slub',
    texture: 'Fluid Crushed Texture',
    translucency: 'Sheer',
    description: 'Ethereal light-filtering linen sheer that diffuses harsh afternoon sunlight into an ambient, soft golden warmth.',
    colors: [
      { name: 'Warm Alabaster', hex: '#FAF6EE' },
      { name: 'Oatmeal Mist', hex: '#E5DACB' },
      { name: 'Charcoal Whisper', hex: '#4A4A48' }
    ],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    roomImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    tag: 'Bestseller'
  },
  {
    id: 'WW-UPH-02',
    name: 'Montmartre Bouclé',
    category: 'upholstery',
    brandHouse: 'Oofy Modern',
    material: 'Virgin Wool, Recycled Cotton Blend',
    texture: 'Deep Heavy Loop Bouclé',
    rubCount: '75,000 Martindale',
    description: 'Chunky, cloud-soft bouclé designed for organic curved sofas and reading armchairs. Exceptionally resilient and cozy.',
    colors: [
      { name: 'Desert Sand', hex: '#EBE2D4' },
      { name: 'Terracotta Rust', hex: '#9E4E39' },
      { name: 'Forest Moss', hex: '#2F3E33' }
    ],
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    roomImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    tag: 'Designers Choice'
  },
  {
    id: 'WW-CUR-03',
    name: 'Grand Chambord Velvet',
    category: 'curtains',
    brandHouse: 'SJ Heritage',
    material: '100% High-Density Cotton Velvet',
    texture: 'Lustrous Matte Velvet',
    translucency: 'Blackout',
    description: 'Substantial acoustic thermal blackout curtain fabric with deep light absorption and regal, liquid-like drape folds.',
    colors: [
      { name: 'Imperial Emerald', hex: '#1C3829' },
      { name: 'Royal Midnight', hex: '#162238' },
      { name: 'Golden Ochre', hex: '#A8803D' }
    ],
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
    roomImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    tag: 'Acoustic Blackout'
  },
  {
    id: 'WW-UPH-04',
    name: 'EnduraShield Chenille',
    category: 'upholstery',
    brandHouse: 'Woven Shield+',
    material: 'Engineered Micro-Polyester with Nano-Coat',
    texture: 'Soft Velvety Chenille',
    rubCount: '120,000 Martindale',
    description: 'Engineered for busy family living. Liquids bead up instantly on the surface, while the texture retains ultra-soft plushness.',
    colors: [
      { name: 'Slate Dove', hex: '#9B9B9B' },
      { name: 'Champagne Taupe', hex: '#B8A898' },
      { name: 'Ink Navy', hex: '#1C273A' }
    ],
    image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef7?auto=format&fit=crop&w=800&q=80',
    roomImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    tag: 'Pet & Kid Friendly'
  },
  {
    id: 'WW-BED-05',
    name: 'Sovereign Sateen 600TC',
    category: 'bedding',
    brandHouse: 'Matlin House',
    material: '100% Giza Egyptian Long-Staple Cotton',
    texture: 'Silky Butter Sateen Weave',
    description: 'The pinnacle of bedroom luxury. Spun from ultra-fine Egyptian threads offering cool-touch softness that softens with every wash.',
    colors: [
      { name: 'Pure Pearl', hex: '#FDFBF7' },
      { name: 'Champagne Ivory', hex: '#EFE7DA' },
      { name: 'Sage Dew', hex: '#C2CBC1' }
    ],
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
    roomImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    tag: '600 Thread Count'
  },
  {
    id: 'WW-CUR-06',
    name: 'Kyoto Woven Jacquard',
    category: 'curtains',
    brandHouse: 'SJ Heritage',
    material: '60% Tussar Silk, 40% Combed Cotton',
    texture: 'Subtle Raised Geometric Jacquard',
    translucency: 'Semi-Sheer',
    description: 'Artfully woven with raised tactile motifs that reflect ambient light. Ideal for formal living rooms and boutique hospitality suites.',
    colors: [
      { name: 'Golden Sand', hex: '#CDB18B' },
      { name: 'Silver Cloud', hex: '#D7D8D9' },
      { name: 'Midnight Onyx', hex: '#232323' }
    ],
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
    roomImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    tag: 'Artisan Loom'
  }
];

export const E_CATALOGUES: ECatalogue[] = [
  {
    id: 'cat-vol-1',
    title: 'The Curtain & Drapery Compendium 2026',
    category: 'Curtains & Sheers',
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
    pages: 148,
    season: 'Autumn/Winter 26',
    downloadUrl: '#'
  },
  {
    id: 'cat-vol-2',
    title: 'High-Performance Upholstery Anthology',
    category: 'Upholstery & Fabrics',
    coverImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
    pages: 184,
    season: 'Annual Volume IV',
    downloadUrl: '#'
  },
  {
    id: 'cat-vol-3',
    title: 'Sanctuary Bedding & Linen Lookbook',
    category: 'Bedsheets & Throws',
    coverImage: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
    pages: 96,
    season: 'Linen Essentials',
    downloadUrl: '#'
  },
  {
    id: 'cat-vol-4',
    title: 'Commercial & Hospitality Contract Drapery',
    category: 'Architectural Spec Book',
    coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
    pages: 210,
    season: 'Projects Edition',
    downloadUrl: '#'
  }
];

