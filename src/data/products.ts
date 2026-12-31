/**
 * Aura Beauty — Editable Product Catalog
 * ---------------------------------------------------------------------------
 * Add, remove, or update products, INR prices, sizes, and shade variants here.
 * Every UI surface (catalog grid, price list, quick view, cart, and order
 * summary) reads directly from this file.
 */

export enum Category {
  All = 'All',
  Skincare = 'Skincare',
  Makeup = 'Makeup',
  Lips = 'Lips',
  Eyes = 'Eyes',
  Haircare = 'Haircare',
}

export enum SortOption {
  Featured = 'featured',
  PriceAsc = 'price-asc',
  PriceDesc = 'price-desc',
  RatingDesc = 'rating-desc',
}

export type IllustrationKind =
  | 'serum'
  | 'jar'
  | 'pump'
  | 'mist'
  | 'foundation'
  | 'compact'
  | 'stick'
  | 'lipstick'
  | 'lipoil'
  | 'balm'
  | 'palette'
  | 'mascara'
  | 'pencil'
  | 'hairoil'
  | 'maskjar'
  | 'tonic';

export interface ProductVariant {
  /** Unique variant identifier used in cart persistence */
  id: string;
  /** Short label displayed on cards, bag, and summary (e.g., "Rose Nude" or "30 ml") */
  label: string;
  /** Optional unit/size note (e.g., "3.8 g") */
  size?: string;
  /** Hex color shown on shade swatches & applied live to product artwork */
  swatchHex?: string;
  /** Price in INR (₹) for this specific variant */
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, Category.All>;
  rating: number;
  reviewCount: number;
  description: string;
  keyNotes: string;
  illustration: IllustrationKind;
  stageBg: string;
  labelLine1: string;
  labelLine2: string;
  featuredOrder: number;
  variants: ProductVariant[];
}

export const CATEGORIES: readonly Category[] = [
  Category.All,
  Category.Skincare,
  Category.Makeup,
  Category.Lips,
  Category.Eyes,
  Category.Haircare,
];

export const FREE_SHIPPING_THRESHOLD = 1500;
export const STANDARD_SHIPPING_FEE = 99;
export const CART_STORAGE_KEY = 'aura_beauty_bag_v2';

export const PRODUCTS: Product[] = [
  // ---------------------------------------------------------------------------
  // SKINCARE (4)
  // ---------------------------------------------------------------------------
  {
    id: 'sk-rosehip-elixir',
    name: 'Luminous Rosehip Elixir',
    category: Category.Skincare,
    rating: 4.9,
    reviewCount: 214,
    description: 'Cold-pressed rosehip and bakuchiol oil that visibly brightens dull skin.',
    keyNotes: 'Rosehip Seed, Bakuchiol, Vitamin E',
    illustration: 'serum',
    stageBg: '#F4EDE6',
    labelLine1: 'ROSEHIP',
    labelLine2: 'ELIXIR',
    featuredOrder: 1,
    variants: [
      { id: '30ml', label: '30 ml', size: '30 ml', swatchHex: '#C49052', price: 2499 },
      { id: '50ml', label: '50 ml', size: '50 ml', swatchHex: '#A77238', price: 3499 },
    ],
  },
  {
    id: 'sk-barrier-cream',
    name: 'Velvet Barrier Cloud Cream',
    category: Category.Skincare,
    rating: 4.8,
    reviewCount: 168,
    description: 'Whipped ceramide cream that locks in 48-hour hydration without heaviness.',
    keyNotes: 'Ceramides NP, Oat Milk, Squalane',
    illustration: 'jar',
    stageBg: '#F3ECE7',
    labelLine1: 'BARRIER',
    labelLine2: 'CREAM',
    featuredOrder: 3,
    variants: [
      { id: '50g', label: '50 g', size: '50 g', swatchHex: '#E8DED4', price: 1899 },
      { id: 'refill', label: '50 g Refill', size: '50 g', swatchHex: '#D8CCC0', price: 1499 },
    ],
  },
  {
    id: 'sk-cleansing-gel',
    name: 'Camellia Silk Cleansing Gel',
    category: Category.Skincare,
    rating: 4.7,
    reviewCount: 129,
    description: 'pH-balanced botanical gel wash that melts sunscreen and impurities softly.',
    keyNotes: 'Camellia Seed, Centella, White Tea',
    illustration: 'pump',
    stageBg: '#F1EFEA',
    labelLine1: 'CAMELLIA',
    labelLine2: 'CLEANSER',
    featuredOrder: 9,
    variants: [
      { id: '120ml', label: '120 ml', size: '120 ml', swatchHex: '#E8E1D7', price: 1199 },
      { id: '250ml', label: '250 ml', size: '250 ml', swatchHex: '#D6CEC2', price: 1999 },
    ],
  },
  {
    id: 'sk-saffron-mist',
    name: 'Saffron Dew Botanical Mist',
    category: Category.Skincare,
    rating: 4.8,
    reviewCount: 142,
    description: 'Ultra-fine hydrosol toning mist infused with Kashmiri saffron and rosewater.',
    keyNotes: 'Saffron Threads, Damask Rose, Glycerin',
    illustration: 'mist',
    stageBg: '#F6EEE8',
    labelLine1: 'SAFFRON',
    labelLine2: 'DEW MIST',
    featuredOrder: 11,
    variants: [
      { id: '50ml', label: '50 ml Travel', size: '50 ml', swatchHex: '#E9CCB0', price: 649 },
      { id: '100ml', label: '100 ml Full', size: '100 ml', swatchHex: '#DCBA98', price: 899 },
    ],
  },

  // ---------------------------------------------------------------------------
  // MAKEUP (3)
  // ---------------------------------------------------------------------------
  {
    id: 'mk-serum-foundation',
    name: 'Satin Skin Serum Foundation',
    category: Category.Makeup,
    rating: 4.8,
    reviewCount: 195,
    description: 'Buildable medium coverage infused with niacinamide for a second-skin finish.',
    keyNotes: 'Niacinamide 2%, Hyaluronic Acid, SPF 25',
    illustration: 'foundation',
    stageBg: '#F4EDE6',
    labelLine1: 'SATIN SKIN',
    labelLine2: 'FOUNDATION',
    featuredOrder: 4,
    variants: [
      { id: 'ivory', label: 'Warm Ivory', size: '30 ml', swatchHex: '#E5C6A8', price: 2299 },
      { id: 'honey', label: 'Golden Honey', size: '30 ml', swatchHex: '#CCA078', price: 2299 },
      { id: 'amber', label: 'Soft Amber', size: '30 ml', swatchHex: '#A67550', price: 2299 },
      { id: 'cocoa', label: 'Warm Espresso', size: '30 ml', swatchHex: '#7A5138', price: 2299 },
    ],
  },
  {
    id: 'mk-cream-blush',
    name: 'Petal Veil Cream Blush',
    category: Category.Makeup,
    rating: 4.9,
    reviewCount: 238,
    description: 'Velvety cream-to-powder compact blush that melts seamlessly with fingertips.',
    keyNotes: 'Peony Extract, Jojoba Esters, Silk Mica',
    illustration: 'compact',
    stageBg: '#F6EBEB',
    labelLine1: 'PETAL',
    labelLine2: 'BLUSH',
    featuredOrder: 6,
    variants: [
      { id: 'peony', label: 'Soft Peony', size: '6.5 g', swatchHex: '#D8A2A2', price: 1299 },
      { id: 'terracotta', label: 'Rose Clay', size: '6.5 g', swatchHex: '#C27C74', price: 1299 },
      { id: 'fig', label: 'Muted Fig', size: '6.5 g', swatchHex: '#9C6268', price: 1299 },
    ],
  },
  {
    id: 'mk-glow-luminizer',
    name: 'Champagne Glow Luminizer',
    category: Category.Makeup,
    rating: 4.7,
    reviewCount: 112,
    description: 'Micro-milled pearl balm stick delivering a lit-from-within glass highlight.',
    keyNotes: 'Shea Butter, Pearl Pigment, Vitamin C',
    illustration: 'stick',
    stageBg: '#F5EFE5',
    labelLine1: 'GLOW',
    labelLine2: 'STICK',
    featuredOrder: 12,
    variants: [
      { id: 'champagne', label: 'Champagne', size: '10 g', swatchHex: '#E4CCA2', price: 1599 },
      { id: 'rosegold', label: 'Rose Gold', size: '10 g', swatchHex: '#DAB0A0', price: 1599 },
      { id: 'bronze', label: 'Sunlit Bronze', size: '10 g', swatchHex: '#B9875E', price: 1599 },
    ],
  },

  // ---------------------------------------------------------------------------
  // LIPS (3)
  // ---------------------------------------------------------------------------
  {
    id: 'lp-cashmere-lipstick',
    name: 'Cashmere Matte Lipstick',
    category: Category.Lips,
    rating: 4.9,
    reviewCount: 304,
    description: 'Cushion-soft matte bullet pigment enriched with sweet almond and rose wax.',
    keyNotes: 'Rose Wax, Sweet Almond Oil, Cocoa Butter',
    illustration: 'lipstick',
    stageBg: '#F6EAEB',
    labelLine1: 'CASHMERE',
    labelLine2: 'MATTE',
    featuredOrder: 2,
    variants: [
      { id: 'rose-nude', label: 'Rose Nude', size: '3.8 g', swatchHex: '#B47173', price: 1199 },
      { id: 'spiced-chai', label: 'Spiced Chai', size: '3.8 g', swatchHex: '#9A5B4C', price: 1199 },
      { id: 'velvet-plum', label: 'Velvet Plum', size: '3.8 g', swatchHex: '#7A3D4D', price: 1199 },
      { id: 'garnet', label: 'Classic Garnet', size: '3.8 g', swatchHex: '#8E2D36', price: 1199 },
    ],
  },
  {
    id: 'lp-glass-oil',
    name: 'Glass Nectar Lip Oil',
    category: Category.Lips,
    rating: 4.8,
    reviewCount: 187,
    description: 'Non-sticky botanical lip oil giving mirror shine and a wash of warm fig.',
    keyNotes: 'Cherry Kernel, Fig Seed, Squalane',
    illustration: 'lipoil',
    stageBg: '#F5ECEE',
    labelLine1: 'GLASS',
    labelLine2: 'LIP OIL',
    featuredOrder: 8,
    variants: [
      { id: 'sheer-fig', label: 'Sheer Fig', size: '6 ml', swatchHex: '#C58186', price: 899 },
      { id: 'peach-dew', label: 'Peach Dew', size: '6 ml', swatchHex: '#DC9A84', price: 899 },
      { id: 'crystal', label: 'Clear Nectar', size: '6 ml', swatchHex: '#EAD5D1', price: 899 },
    ],
  },
  {
    id: 'lp-berry-balm',
    name: 'Mulberry Velvet Lip Balm',
    category: Category.Lips,
    rating: 4.7,
    reviewCount: 156,
    description: 'Restorative overnight salve with a subtle sheer mulberry tint for dry lips.',
    keyNotes: 'Kokum Butter, Mulberry, Plant Lanolin',
    illustration: 'balm',
    stageBg: '#F3EAEE',
    labelLine1: 'MULBERRY',
    labelLine2: 'BALM',
    featuredOrder: 14,
    variants: [
      { id: 'berry', label: 'Berry Tint', size: '12 g', swatchHex: '#9E5868', price: 499 },
      { id: 'vanilla', label: 'Raw Vanilla', size: '12 g', swatchHex: '#DFC9B4', price: 499 },
    ],
  },

  // ---------------------------------------------------------------------------
  // EYES (3)
  // ---------------------------------------------------------------------------
  {
    id: 'ey-dusk-palette',
    name: 'Dusk Atelier Eyeshadow Palette',
    category: Category.Eyes,
    rating: 4.9,
    reviewCount: 173,
    description: 'Curated warm taupe, muted rose, and bronze mattes paired with satin shimmers.',
    keyNotes: 'Talc-Free Mineral Pigments, Silk Powders',
    illustration: 'palette',
    stageBg: '#F4EDE9',
    labelLine1: 'DUSK',
    labelLine2: 'ATELIER',
    featuredOrder: 5,
    variants: [
      { id: 'warm-dusk', label: 'Warm Dusk', size: '14 g · 9 Shades', swatchHex: '#B68B72', price: 2999 },
      { id: 'rose-quartz', label: 'Rose Quartz', size: '14 g · 9 Shades', swatchHex: '#C69799', price: 2999 },
    ],
  },
  {
    id: 'ey-silk-mascara',
    name: 'Noir Silk Lengthening Mascara',
    category: Category.Eyes,
    rating: 4.8,
    reviewCount: 201,
    description: 'Tubing serum mascara that lifts, defines, and rinses cleanly with warm water.',
    keyNotes: 'Castor Oil, Panthenol, Carnauba Wax',
    illustration: 'mascara',
    stageBg: '#EFECE8',
    labelLine1: 'NOIR SILK',
    labelLine2: 'MASCARA',
    featuredOrder: 10,
    variants: [
      { id: 'obsidian', label: 'Obsidian Black', size: '8 ml', swatchHex: '#1F1D1B', price: 1099 },
      { id: 'espresso', label: 'Dark Espresso', size: '8 ml', swatchHex: '#4E3930', price: 1099 },
    ],
  },
  {
    id: 'ey-brow-pencil',
    name: 'Precision Micro Brow Pencil',
    category: Category.Eyes,
    rating: 4.7,
    reviewCount: 118,
    description: 'Ultra-fine retractable tip with spoolie brush for feathered hair-like strokes.',
    keyNotes: 'Vitamin E, Natural Rice Bran Wax',
    illustration: 'pencil',
    stageBg: '#F2EDE8',
    labelLine1: 'MICRO',
    labelLine2: 'BROW',
    featuredOrder: 16,
    variants: [
      { id: 'espresso', label: 'Soft Espresso', size: '0.09 g', swatchHex: '#59443A', price: 699 },
      { id: 'taupe', label: 'Warm Taupe', size: '0.09 g', swatchHex: '#846D5E', price: 699 },
      { id: 'ebony', label: 'Natural Ebony', size: '0.09 g', swatchHex: '#2E2927', price: 699 },
    ],
  },

  // ---------------------------------------------------------------------------
  // HAIRCARE (3)
  // ---------------------------------------------------------------------------
  {
    id: 'hr-argan-oil',
    name: 'Amla & Argan Gloss Hair Oil',
    category: Category.Haircare,
    rating: 4.8,
    reviewCount: 164,
    description: 'Weightless botanical elixir that tames frizz and protects against heat styling.',
    keyNotes: 'Wild Amla, Moroccan Argan, Bhringraj',
    illustration: 'hairoil',
    stageBg: '#F6F0E4',
    labelLine1: 'AMLA &',
    labelLine2: 'ARGAN OIL',
    featuredOrder: 7,
    variants: [
      { id: '50ml', label: '50 ml', size: '50 ml', swatchHex: '#D1A45B', price: 1699 },
      { id: '100ml', label: '100 ml', size: '100 ml', swatchHex: '#B6863E', price: 2599 },
    ],
  },
  {
    id: 'hr-hibiscus-mask',
    name: 'Hibiscus Repair Hair Mask',
    category: Category.Haircare,
    rating: 4.9,
    reviewCount: 149,
    description: 'Intensive weekly conditioning mask that restores softness to stressed strands.',
    keyNotes: 'Red Hibiscus, Coconut Cream, Amino Acids',
    illustration: 'maskjar',
    stageBg: '#F6EDEB',
    labelLine1: 'HIBISCUS',
    labelLine2: 'HAIR MASK',
    featuredOrder: 13,
    variants: [
      { id: '100g', label: '100 g', size: '100 g', swatchHex: '#E5C0BC', price: 949 },
      { id: '200g', label: '200 g', size: '200 g', swatchHex: '#D8A9A5', price: 1499 },
    ],
  },
  {
    id: 'hr-neroli-tonic',
    name: 'Neroli Scalp Revival Mist',
    category: Category.Haircare,
    rating: 4.6,
    reviewCount: 93,
    description: 'Cooling leave-in mist with rosemary and neroli to soothe and refresh roots.',
    keyNotes: 'Rosemary Water, Neroli, Niacinamide',
    illustration: 'tonic',
    stageBg: '#EEF0EB',
    labelLine1: 'NEROLI',
    labelLine2: 'SCALP MIST',
    featuredOrder: 15,
    variants: [
      { id: '100ml', label: '100 ml', size: '100 ml', swatchHex: '#B9C1AD', price: 999 },
      { id: '200ml', label: '200 ml', size: '200 ml', swatchHex: '#9BA58E', price: 1599 },
    ],
  },
];
