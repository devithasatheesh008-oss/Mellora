import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import type { Product, ProductVariant } from '../data/products';
import { Category } from '../data/products';
import { formatINR } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

interface QuickViewModalProps {
  product: Product | null;
  initialVariantId: string | null;
  onClose: () => void;
  onAddToBag: (product: Product, variant: ProductVariant, qty: number) => void;
}

const COLOR_SWATCH_CATEGORIES: readonly Category[] = [
  Category.Makeup,
  Category.Lips,
  Category.Eyes,
];

export function QuickViewModal({
  product,
  initialVariantId,
  onClose,
  onAddToBag,
}: QuickViewModalProps) {
  const [variantId, setVariantId] = useState<string>('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setVariantId(initialVariantId ?? product.variants[0].id);
      setQty(1);
    }
  }, [product, initialVariantId]);

  if (!product) return null;

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const useColorSwatches = COLOR_SWATCH_CATEGORIES.includes(product.category);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/45 backdrop-blur-[2px]"
    >
      <div className="relative w-full max-w-2xl bg-cream border border-hairline rounded-2xl overflow-hidden shadow-[var(--shadow-editorial)] grid grid-cols-1 sm:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-cream/90 border border-hairline flex items-center justify-center text-charcoal hover:bg-white transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Artwork Preview */}
        <div
          className="aspect-[4/3] sm:aspect-auto flex items-center justify-center p-4"
          style={{ backgroundColor: product.stageBg }}
        >
          <ProductArtwork product={product} variant={variant} className="w-full h-full max-h-[300px] object-contain" />
        </div>

        {/* Details */}
        <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <p className="text-xs text-charcoal-muted mb-2 tabular-nums">
              {product.category} <span aria-hidden="true">·</span>{' '}
              <span className="text-gold" aria-hidden="true">
                ★
              </span>{' '}
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </p>
            <h3 id="quickview-title" className="font-editorial text-2xl text-charcoal leading-snug mb-1.5">
              {product.name}
            </h3>
            <p className="text-lg font-semibold text-charcoal tabular-nums mb-3">
              {formatINR(variant.price)}
            </p>
            <p className="text-sm leading-relaxed text-charcoal-soft mb-4">{product.description}</p>

            {/* Variant Selector */}
            <div className="mb-4 space-y-2">
              <p className="text-xs text-charcoal-soft">
                <span className="font-medium text-charcoal">
                  {useColorSwatches ? 'Shade:' : 'Size:'}
                </span>{' '}
                {variant.label}
                {variant.size && !variant.label.includes(variant.size) ? ` (${variant.size})` : ''}
              </p>

              {useColorSwatches ? (
                <div className="flex flex-wrap items-center gap-2">
                  {product.variants.map((v) => {
                    const isSelected = v.id === variant.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        aria-label={v.label}
                        title={v.label}
                        onClick={() => setVariantId(v.id)}
                        className={`w-7 h-7 rounded-full transition-transform ${
                          isSelected
                            ? 'ring-2 ring-charcoal ring-offset-2 ring-offset-cream scale-105'
                            : 'ring-1 ring-black/15 hover:scale-105'
                        }`}
                        style={{ backgroundColor: v.swatchHex ?? '#D4A5A5' }}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const isSelected = v.id === variant.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVariantId(v.id)}
                        className={`h-8 px-3 rounded-full text-xs font-medium border transition-colors ${
                          isSelected
                            ? 'bg-charcoal text-cream border-charcoal'
                            : 'bg-white text-charcoal-soft border-hairline hover:border-charcoal/45'
                        }`}
                      >
                        {v.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-hairline text-xs text-charcoal-muted">
              <span className="font-medium text-charcoal">Key Notes:</span> {product.keyNotes}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center border border-hairline rounded-full bg-white h-11 px-1">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-9 flex items-center justify-center text-charcoal hover:text-gold-ink"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="w-7 text-center text-sm font-medium tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((prev) => Math.min(20, prev + 1))}
                aria-label="Increase quantity"
                className="w-8 h-9 flex items-center justify-center text-charcoal hover:text-gold-ink"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, variant, qty);
                onClose();
              }}
              className="flex-1 h-11 rounded-full bg-charcoal text-cream text-sm font-medium hover:bg-[#2F2B28] transition-colors"
            >
              Add to Bag · {formatINR(variant.price * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
