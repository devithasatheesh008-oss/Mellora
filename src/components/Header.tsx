import { useEffect, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES, Category } from '../data/products';

interface HeaderProps {
  activeCategory: Category;
  onSelectCategory: (category: Category, shouldScroll?: boolean) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  bagCount: number;
  badgeBumpKey: number;
  onOpenCart: () => void;
}

export function Header({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  bagCount,
  badgeBumpKey,
  onOpenCart,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-cream/85 backdrop-blur-md border-b border-hairline/85 transition-shadow duration-200 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      {/* Primary Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="font-editorial text-[22px] sm:text-2xl font-medium tracking-tight text-charcoal whitespace-nowrap shrink-0"
          aria-label="Aura Beauty Home"
        >
          Aura Beauty
        </a>

        {/* Zone 2: Desktop Category Tabs */}
        <nav aria-label="Product categories" className="hidden lg:flex items-center gap-6">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-current={isActive ? 'true' : undefined}
                onClick={() => onSelectCategory(category, true)}
                className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'font-semibold text-charcoal'
                    : 'font-medium text-charcoal-soft hover:text-charcoal'
                }`}
              >
                {category}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-charcoal transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search Input & Bag Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden sm:flex items-center relative w-48 md:w-56 xl:w-64">
            <Search
              className="w-4 h-4 text-charcoal-muted absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search cosmetics..."
              aria-label="Search products by name, category, or shade"
              className="w-full h-9 pl-9 pr-8 rounded-full bg-white/85 border border-hairline text-sm text-charcoal placeholder:text-charcoal-muted/80 focus:border-gold focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 p-0.5 text-charcoal-muted hover:text-charcoal rounded-full"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            aria-label="Toggle search bar"
            aria-expanded={mobileSearchOpen}
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-charcoal hover:bg-linen transition-colors"
          >
            {mobileSearchOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Search className="w-5 h-5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-full text-charcoal hover:bg-linen transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="hidden md:inline text-sm font-medium">Bag</span>
            <span
              key={badgeBumpKey}
              aria-live="polite"
              className={`tabular-nums inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-charcoal text-cream text-[11px] font-semibold leading-none ${
                badgeBumpKey > 0 ? 'badge-bump' : ''
              }`}
            >
              {bagCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Expandable Search */}
      {mobileSearchOpen && (
        <div className="sm:hidden border-t border-hairline/70 bg-cream px-4 py-2.5">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-charcoal-muted absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search serums, lipsticks, shades..."
              aria-label="Search products"
              className="w-full h-10 pl-9 pr-9 rounded-full bg-white border border-hairline text-sm text-charcoal placeholder:text-charcoal-muted/80 focus:border-gold"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 p-0.5 text-charcoal-muted hover:text-charcoal"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Compact Tablet/Mobile Category Strip */}
      <div className="lg:hidden border-t border-hairline/60 bg-cream/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-5 overflow-x-auto no-scrollbar h-10">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category, true)}
                className={`relative h-full text-xs whitespace-nowrap shrink-0 transition-colors flex items-center ${
                  isActive
                    ? 'font-semibold text-charcoal'
                    : 'font-medium text-charcoal-muted hover:text-charcoal'
                }`}
              >
                {category}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-charcoal rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
