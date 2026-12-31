import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDownRight,
  Check,
  ChevronDown,
  LayoutGrid,
  Leaf,
  List,
  Plus,
  SearchX,
  Sparkles,
  Truck,
} from 'lucide-react';
import heroImage from './assets/images/hero_aura_clean_1798705513525.jpg';
import atelierImage from './assets/images/about_aura_atelier_1798705502006.jpg';
import {
  CART_STORAGE_KEY,
  Category,
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  STANDARD_SHIPPING_FEE,
  SortOption,
  type Product,
  type ProductVariant,
} from './data/products';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductArtwork } from './components/ProductArtwork';
import { CartDrawer, type ResolvedCartItem } from './components/CartDrawer';
import { OrderSummaryModal } from './components/OrderSummaryModal';
import { QuickViewModal } from './components/QuickViewModal';
import { formatINR, type CartItem } from './utils/format';

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        item &&
        typeof item.productId === 'string' &&
        typeof item.variantId === 'string' &&
        Number.isInteger(item.qty) &&
        item.qty > 0 &&
        PRODUCTS.some(
          (p) =>
            p.id === item.productId &&
            p.variants.some((v) => v.id === item.variantId),
        ),
    );
  } catch {
    return [];
  }
}

function buildDefaultVariantMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const product of PRODUCTS) {
    map[product.id] = product.variants[0].id;
  }
  return map;
}

interface ToastMessage {
  id: number;
  text: string;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.All);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>(SortOption.Featured);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(
    buildDefaultVariantMap,
  );
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [badgeBumpKey, setBadgeBumpKey] = useState(0);
  const [quickViewTarget, setQuickViewTarget] = useState<{
    product: Product;
    variantId: string;
  } | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [orderRef, setOrderRef] = useState('#AB-4021');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterFeedback, setNewsletterFeedback] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota / privacy mode errors gracefully
    }
  }, [cart]);

  // Escape key closes overlays & lock body scroll when open
  const anyOverlayOpen = cartOpen || quickViewTarget !== null || summaryOpen;
  useEffect(() => {
    if (!anyOverlayOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setQuickViewTarget(null);
        setSummaryOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [anyOverlayOpen]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== Category.All && product.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const variantMatches = product.variants.some((v) =>
        v.label.toLowerCase().includes(q),
      );
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.keyNotes.toLowerCase().includes(q) ||
        variantMatches
      );
    });

    return [...list].sort((a, b) => {
      const aPrice =
        a.variants.find((v) => v.id === selectedVariants[a.id])?.price ??
        a.variants[0].price;
      const bPrice =
        b.variants.find((v) => v.id === selectedVariants[b.id])?.price ??
        b.variants[0].price;

      switch (sortBy) {
        case SortOption.PriceAsc:
          return aPrice - bPrice;
        case SortOption.PriceDesc:
          return bPrice - aPrice;
        case SortOption.RatingDesc:
          return b.rating - a.rating || aPrice - bPrice;
        case SortOption.Featured:
        default:
          return a.featuredOrder - b.featuredOrder;
      }
    });
  }, [activeCategory, searchQuery, sortBy, selectedVariants]);

  // Resolved cart items & live INR totals
  const resolvedCartItems = useMemo<ResolvedCartItem[]>(() => {
    const items: ResolvedCartItem[] = [];
    for (const entry of cart) {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      const variant = product?.variants.find((v) => v.id === entry.variantId);
      if (product && variant) {
        items.push({ product, variant, qty: entry.qty });
      }
    }
    return items;
  }, [cart]);

  const { itemCount, subtotal, shippingFee, total } = useMemo(() => {
    let count = 0;
    let sum = 0;
    for (const item of resolvedCartItems) {
      count += item.qty;
      sum += item.variant.price * item.qty;
    }
    const ship =
      sum === 0 || sum >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    return { itemCount: count, subtotal: sum, shippingFee: ship, total: sum + ship };
  }, [resolvedCartItems]);

  const pushToast = (text: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2400);
  };

  const handleSelectCategory = (category: Category, shouldScroll = false) => {
    setActiveCategory(category);
    if (shouldScroll) {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim().length > 0 && window.scrollY < 260) {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectVariant = (productId: string, variantId: string) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variantId }));
  };

  const handleAddToBag = (
    product: Product,
    variant: ProductVariant,
    qty = 1,
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (entry) =>
          entry.productId === product.id && entry.variantId === variant.id,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { productId: product.id, variantId: variant.id, qty }];
    });
    setBadgeBumpKey((k) => k + 1);
    pushToast(`Added ${product.name} (${variant.label})`);
  };

  const handleUpdateQty = (
    productId: string,
    variantId: string,
    delta: number,
  ) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.productId === productId && entry.variantId === variantId
            ? { ...entry, qty: entry.qty + delta }
            : entry,
        )
        .filter((entry) => entry.qty > 0),
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (entry) =>
          !(entry.productId === productId && entry.variantId === variantId),
      ),
    );
  };

  const handleOpenOrderSummary = () => {
    setOrderRef(`#AB-${Math.floor(1000 + Math.random() * 9000)}`);
    setCartOpen(false);
    setSummaryOpen(true);
  };

  const handleClearCartAndClose = () => {
    setCart([]);
    setSummaryOpen(false);
    pushToast('Bag cleared. Ready for your next ritual.');
  };

  const handleResetFilters = () => {
    setActiveCategory(Category.All);
    setSearchQuery('');
    setSortBy(SortOption.Featured);
  };

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterFeedback({
        text: 'Please enter a valid email address.',
        isError: true,
      });
      return;
    }
    setNewsletterFeedback({
      text: `Thank you — ${email} is subscribed to The Journal.`,
      isError: false,
    });
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal selection:bg-blush-soft selection:text-charcoal">
      {/* Skip link for keyboard navigation */}
      <a
        href="#catalog"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-charcoal focus:text-cream focus:px-4 focus:py-2 focus:text-sm focus:rounded-md"
      >
        Skip to catalog
      </a>

      {/* Sticky Glassmorphic Header */}
      <Header
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        bagCount={itemCount}
        badgeBumpKey={badgeBumpKey}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {/* =======================================================
            EDITORIAL HERO BANNER
            ======================================================= */}
        <section id="home" className="border-b border-hairline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Hero Copy */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-gold-ink mb-5">
                  Botanical Luxury · Transparent INR Pricing
                </p>
                <h1 className="font-editorial text-[clamp(2.5rem,5vw,4.15rem)] leading-[1.08] font-normal tracking-tight text-charcoal text-balance mb-6">
                  Quiet rituals for{' '}
                  <em className="italic font-normal text-charcoal-soft">luminous</em>{' '}
                  everyday skin
                </h1>
                <p className="text-base sm:text-[17px] leading-relaxed text-charcoal-soft max-w-lg mb-8">
                  Small-batch skincare, satin complexion staples, and velvet lip color crafted with cold-pressed botanicals and honest, tax-inclusive pricing in ₹.
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="#catalog"
                    className="inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-charcoal text-cream text-sm font-medium tracking-wide hover:bg-[#2F2B28] active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Explore Collection</span>
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode('list');
                      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="nav-link text-sm font-medium text-charcoal-soft hover:text-charcoal transition-colors py-2"
                  >
                    View INR Price List
                  </button>
                </div>
              </div>

              {/* Hero Studio Photography */}
              <div className="lg:col-span-6 flex items-stretch">
                <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[420px] rounded-2xl overflow-hidden bg-linen border border-hairline/75 shadow-[var(--shadow-editorial)]">
                  <img
                    src={heroImage}
                    alt="Aura Beauty amber glass serum dropper, cream ceramic moisturizer jar, and soft blush compact arranged on warm travertine stone"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Quiet Promise Strip */}
            <div className="mt-12 pt-8 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div className="flex items-start gap-3">
                <Leaf className="w-4 h-4 text-gold-ink mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-charcoal">Cruelty-Free Botanicals</p>
                  <p className="text-charcoal-muted mt-0.5">
                    Cold-pressed plant actives, zero parabens or mineral oils.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-gold-ink mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-charcoal">Calibrated for Indian Skin</p>
                  <p className="text-charcoal-muted mt-0.5">
                    Balanced pigments and breathable textures for humid weather.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-gold-ink mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-charcoal">Complimentary Shipping</p>
                  <p className="text-charcoal-muted mt-0.5">
                    Free pan-India delivery on every order above {formatINR(FREE_SHIPPING_THRESHOLD)}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            CATALOG GRID & INR PRICE LIST
            ======================================================= */}
        <section id="catalog" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Heading & Controls Row */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-7 border-b border-hairline">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-gold-ink mb-2">
                  {activeCategory === Category.All ? 'Complete Collection' : activeCategory} · INR (₹)
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-charcoal">
                  The Aura Catalog
                </h2>
                <p className="text-sm text-charcoal-muted mt-1.5 tabular-nums" aria-live="polite">
                  Showing {filteredProducts.length} of {PRODUCTS.length} essentials
                  {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Gallery / Price List Toggle */}
                <div
                  className="inline-flex items-center p-1 rounded-full bg-linen border border-hairline"
                  role="group"
                  aria-label="Switch catalog layout"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === 'grid'}
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                      viewMode === 'grid'
                        ? 'bg-white text-charcoal shadow-sm'
                        : 'text-charcoal-muted hover:text-charcoal'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Gallery</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'list'}
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                      viewMode === 'list'
                        ? 'bg-white text-charcoal shadow-sm'
                        : 'text-charcoal-muted hover:text-charcoal'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Price List</span>
                  </button>
                </div>

                {/* Sort Select */}
                <div className="relative flex items-center">
                  <label htmlFor="sort-control" className="sr-only">
                    Sort products
                  </label>
                  <select
                    id="sort-control"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-10 pl-4 pr-9 rounded-full bg-white border border-hairline text-sm font-medium text-charcoal appearance-none cursor-pointer hover:border-gold/70 focus:border-gold transition-colors"
                  >
                    <option value={SortOption.Featured}>Sort: Featured</option>
                    <option value={SortOption.PriceAsc}>Price: Low to High</option>
                    <option value={SortOption.PriceDesc}>Price: High to Low</option>
                    <option value={SortOption.RatingDesc}>Top Rated</option>
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-charcoal-muted absolute right-3 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {/* Catalog Content */}
            <div className="mt-8">
              {filteredProducts.length === 0 ? (
                <div className="py-20 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blush-soft flex items-center justify-center text-charcoal">
                    <SearchX className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-editorial text-2xl text-charcoal mb-2">
                    No matching products found
                  </h3>
                  <p className="text-sm text-charcoal-muted max-w-sm mx-auto mb-6">
                    Try another search term or switch back to all categories to view our full lineup.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-charcoal text-cream text-sm font-medium hover:bg-[#2F2B28] transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      selectedVariantId={
                        selectedVariants[product.id] ?? product.variants[0].id
                      }
                      onSelectVariant={handleSelectVariant}
                      onAddToBag={(p, v) => handleAddToBag(p, v, 1)}
                      onQuickView={(p, v) =>
                        setQuickViewTarget({ product: p, variantId: v.id })
                      }
                    />
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto bg-white border border-hairline rounded-2xl">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="border-b border-hairline bg-linen/70 text-xs uppercase tracking-[0.08em] text-charcoal-muted">
                        <th className="py-3.5 pl-5 pr-3 font-medium">Product</th>
                        <th className="py-3.5 px-3 font-medium">Category</th>
                        <th className="py-3.5 px-3 font-medium">Selected Shade / Size</th>
                        <th className="py-3.5 px-3 font-medium text-right">Rating</th>
                        <th className="py-3.5 px-3 font-medium text-right">Price</th>
                        <th className="py-3.5 pl-3 pr-5 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline/80 text-sm">
                      {filteredProducts.map((product) => {
                        const variant =
                          product.variants.find(
                            (v) => v.id === selectedVariants[product.id],
                          ) ?? product.variants[0];
                        return (
                          <tr
                            key={product.id}
                            className="hover:bg-cream/65 transition-colors"
                          >
                            <td className="py-3.5 pl-5 pr-3">
                              <div className="flex items-center gap-3.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setQuickViewTarget({
                                      product,
                                      variantId: variant.id,
                                    })
                                  }
                                  aria-label={`Preview ${product.name}`}
                                  className="w-14 h-11 rounded-lg overflow-hidden border border-hairline/80 shrink-0"
                                >
                                  <ProductArtwork
                                    product={product}
                                    variant={variant}
                                    className="w-full h-full object-cover"
                                  />
                                </button>
                                <div className="min-w-0">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setQuickViewTarget({
                                        product,
                                        variantId: variant.id,
                                      })
                                    }
                                    className="font-semibold text-charcoal hover:text-gold-ink transition-colors text-left"
                                  >
                                    {product.name}
                                  </button>
                                  <p className="text-xs text-charcoal-muted truncate max-w-[260px]">
                                    {product.description}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-3 text-charcoal-soft whitespace-nowrap">
                              {product.category}
                            </td>
                            <td className="py-3.5 px-3 whitespace-nowrap">
                              <select
                                value={variant.id}
                                aria-label={`Select shade or size for ${product.name}`}
                                onChange={(e) =>
                                  handleSelectVariant(product.id, e.target.value)
                                }
                                className="h-8 px-2.5 rounded-lg bg-cream/80 border border-hairline text-xs text-charcoal focus:border-gold cursor-pointer"
                              >
                                {product.variants.map((v) => (
                                  <option key={v.id} value={v.id}>
                                    {v.label} ({formatINR(v.price)})
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="py-3.5 px-3 text-right tabular-nums whitespace-nowrap text-charcoal-soft">
                              <span className="text-gold" aria-hidden="true">
                                ★
                              </span>{' '}
                              {product.rating.toFixed(1)}
                            </td>
                            <td className="py-3.5 px-3 text-right font-semibold text-charcoal tabular-nums whitespace-nowrap">
                              {formatINR(variant.price)}
                            </td>
                            <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => handleAddToBag(product, variant, 1)}
                                className="h-8 px-3.5 rounded-full bg-charcoal text-cream text-xs font-medium hover:bg-[#2F2B28] transition-colors inline-flex items-center gap-1"
                              >
                                <Plus className="w-3 h-3" aria-hidden="true" />
                                <span>Add</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* =======================================================
            BRAND PHILOSOPHY / ATELIER SECTION
            ======================================================= */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-hairline bg-linen/60 py-16 sm:py-20 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-blush-soft/45 border border-hairline/80 shadow-[var(--shadow-editorial)]">
                  <img
                    src={atelierImage}
                    alt="Glass pipette dispensing golden botanical oil into a travertine mortar surrounded by soft rose petals and eucalyptus"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-gold-ink mb-3">
                  Our Philosophy
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-charcoal text-balance mb-5">
                  Formulated slowly, priced transparently
                </h2>
                <p className="text-base leading-relaxed text-charcoal-soft max-w-2xl mb-8">
                  Born in Bandra West, Aura Beauty replaces cluttered 10-step routines with thoughtful, multi-tasking essentials. Every formula pairs clinically proven actives—niacinamide, ceramides, and squalane—with Kashmiri saffron, rosehip, and cold-pressed amla sourced directly from independent growers across India.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-hairline">
                  <div>
                    <p className="font-editorial text-2xl sm:text-3xl text-charcoal tabular-nums">
                      100%
                    </p>
                    <p className="text-sm text-charcoal-muted mt-1">
                      Vegan &amp; cruelty-free
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl sm:text-3xl text-charcoal tabular-nums">
                      {PRODUCTS.length}
                    </p>
                    <p className="text-sm text-charcoal-muted mt-1">
                      Small-batch essentials
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl sm:text-3xl text-charcoal tabular-nums">
                      {formatINR(FREE_SHIPPING_THRESHOLD)}
                    </p>
                    <p className="text-sm text-charcoal-muted mt-1">
                      Free shipping threshold
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =======================================================
          MINIMALIST FOOTER
          ======================================================= */}
      <footer className="border-t border-hairline bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            <div className="lg:col-span-4">
              <a
                href="#home"
                className="font-editorial text-2xl font-medium tracking-tight text-charcoal"
              >
                Aura Beauty
              </a>
              <p className="text-sm leading-relaxed text-charcoal-muted max-w-xs mt-3">
                Calm botanical cosmetics formulated in small batches with honest INR pricing.
              </p>
              <p className="text-xs text-charcoal-muted mt-5">
                24 Chapel Road, Bandra West, Mumbai 400050
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-charcoal-muted">
                <li>
                  <a href="#home" className="hover:text-charcoal transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-charcoal transition-colors">
                    Catalog
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode('list');
                      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="hover:text-charcoal transition-colors"
                  >
                    Price List
                  </button>
                </li>
                <li>
                  <a href="#about" className="hover:text-charcoal transition-colors">
                    Philosophy
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal mb-4">
                Concierge
              </h3>
              <ul className="space-y-2.5 text-sm text-charcoal-muted">
                <li>
                  <a
                    href="mailto:concierge@aurabeauty.in"
                    className="hover:text-charcoal transition-colors"
                  >
                    concierge@aurabeauty.in
                  </a>
                </li>
                <li className="tabular-nums">+91 22 4092 1840</li>
                <li>Mon – Sat, 10:00 AM – 7:00 PM IST</li>
                <li>Free shipping above {formatINR(FREE_SHIPPING_THRESHOLD)}</li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal mb-4">
                The Journal
              </h3>
              <p className="text-sm text-charcoal-muted mb-3">
                Quiet notes on seasonal releases and refill reminders.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2" noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 min-w-0 h-10 px-3.5 rounded-full bg-white border border-hairline text-sm text-charcoal placeholder:text-charcoal-muted/75 focus:border-gold"
                />
                <button
                  type="submit"
                  className="h-10 px-5 rounded-full bg-charcoal text-cream text-xs font-medium tracking-wide hover:bg-[#2F2B28] transition-colors whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
              {newsletterFeedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-xs mt-2.5 ${
                    newsletterFeedback.isError ? 'text-blush-deep' : 'text-gold-ink'
                  }`}
                >
                  {newsletterFeedback.text}
                </p>
              )}
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-charcoal-muted">
            <p>&copy; {new Date().getFullYear()} Aura Beauty. All rights reserved.</p>
            <p>All prices listed in Indian Rupees (₹), inclusive of applicable taxes.</p>
          </div>
        </div>
      </footer>

      {/* Slide-Out Shopping Bag Drawer */}
      <CartDrawer
        open={cartOpen}
        items={resolvedCartItems}
        subtotal={subtotal}
        shippingFee={shippingFee}
        total={total}
        itemCount={itemCount}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onOpenOrderSummary={handleOpenOrderSummary}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewTarget?.product ?? null}
        initialVariantId={quickViewTarget?.variantId ?? null}
        onClose={() => setQuickViewTarget(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Static Order Request / Copy Summary Modal */}
      <OrderSummaryModal
        open={summaryOpen}
        items={resolvedCartItems}
        subtotal={subtotal}
        shippingFee={shippingFee}
        total={total}
        orderRef={orderRef}
        onClose={() => setSummaryOpen(false)}
        onClearCartAndClose={handleClearCartAndClose}
      />

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 pointer-events-none max-w-xs w-full px-2 sm:px-0"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-2.5 bg-charcoal text-cream text-xs sm:text-[13px] font-medium px-4 py-3 rounded-xl shadow-[var(--shadow-editorial)]"
          >
            <Check className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
            <span className="truncate">{toast.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
