import { useEffect, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import type { Product, ProductVariant } from '../data/products';
import { Category } from '../data/products';
import { formatINR } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  selectedVariantId: string;
  onSelectVariant: (productId: string, variantId: string) => void;
  onAddToBag: (product: Product, variant: ProductVariant) => void;
  onQuickView: (product: Product, variant: ProductVariant) => void;
}

const COLOR_SWATCH_CATEGORIES: readonly Category[] = [
  Category.Makeup,
  Category.Lips,
  Category.Eyes,
];

export function ProductCard({
  product,
  selectedVariantId,
  onSelectVariant,
  onAddToBag,
  onQuickView,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const useColorSwatches = COLOR_SWATCH_CATEGORIES.includes(product.category);

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 900);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const handleAdd = () => {
    onAddToBag(product, selectedVariant);
    setJustAdded(true);
  };

  return (
    <article className="group flex flex-col bg-white border border-hairline rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-editorial)]">
      {/* Shade-Reactive Studio Illustration Stage */}
      <button
        type="button"
        onClick={() => onQuickView(product, selectedVariant)}
        aria-label={`Preview ${product.name} in ${selectedVariant.label}`}
        className="relative aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-offset-[-3px]"
      >
        <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.035]">
          <ProductArtwork product={product} variant={selectedVariant} className="w-full h-full" />
        </div>
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-3 right-3 h-7 px-3 rounded-full bg-cream/95 border border-hairline text-[11px] font-medium text-charcoal inline-flex items-center">
          Quick View
        </span>
      </button>

      {/* Card Body */}
      <div className="flex-1 flex flex-col p-5">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center justify-between gap-2 text-xs text-charcoal-muted mb-2">
          <span className="uppercase tracking-[0.08em] font-medium">{product.category}</span>
          <span
            className="inline-flex items-center gap-1 tabular-nums font-medium text-charcoal-soft"
            aria-label={`Rated ${product.rating} out of 5`}
          >
            <span className="text-gold" aria-hidden="true">
              ★
            </span>
            <span>{product.rating.toFixed(1)}</span>
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[16px] font-semibold text-charcoal leading-snug mb-1.5">
          <button
            type="button"
            onClick={() => onQuickView(product, selectedVariant)}
            className="text-left hover:text-gold-ink transition-colors"
          >
            {product.name}
          </button>
        </h3>

        {/* Description */}
        <p className="text-[13px] leading-relaxed text-charcoal-muted line-clamp-2 mb-4">
          {product.description}
        </p>

        {/* Quick Shade / Variant Selector */}
        <div className="mt-auto mb-4 space-y-2">
          <p className="text-xs text-charcoal-soft">
            <span className="font-medium text-charcoal">{selectedVariant.label}</span>
            {selectedVariant.size && !selectedVariant.label.includes(selectedVariant.size) && (
              <span className="text-charcoal-muted"> · {selectedVariant.size}</span>
            )}
          </p>

          {useColorSwatches ? (
            <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label={`Select shade for ${product.name}`}>
              {product.variants.map((variant) => {
                const isSelected = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={variant.label}
                    title={variant.label}
                    onClick={() => onSelectVariant(product.id, variant.id)}
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform ${
                      isSelected
                        ? 'ring-2 ring-charcoal ring-offset-2 ring-offset-white scale-105'
                        : 'ring-1 ring-black/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: variant.swatchHex ?? '#D4A5A5' }}
                  />
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label={`Select size for ${product.name}`}>
              {product.variants.map((variant) => {
                const isSelected = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectVariant(product.id, variant.id)}
                    className={`h-7 px-2.5 rounded-full text-[11px] font-medium border transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-charcoal text-cream border-charcoal'
                        : 'bg-cream/60 text-charcoal-soft border-hairline hover:border-charcoal/45 hover:text-charcoal'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Price & Primary Add to Bag Action */}
        <div className="pt-3.5 border-t border-hairline/80 flex items-center justify-between gap-3">
          <span className="text-[17px] font-semibold text-charcoal tabular-nums">
            {formatINR(selectedVariant.price)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} (${selectedVariant.label}) to bag`}
            className={`h-9 px-4 rounded-full text-cream text-xs font-medium tracking-wide active:scale-[0.97] transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              justAdded ? 'bg-gold-ink' : 'bg-charcoal hover:bg-[#2F2B28]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
