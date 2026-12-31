import { useEffect, useRef } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  type Product,
  type ProductVariant,
} from '../data/products';
import { cartItemKey, formatINR } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

export interface ResolvedCartItem {
  product: Product;
  variant: ProductVariant;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  items: ResolvedCartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  itemCount: number;
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onOpenOrderSummary: () => void;
}

export function CartDrawer({
  open,
  items,
  subtotal,
  shippingFee,
  total,
  itemCount,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOpenOrderSummary,
}: CartDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
    }
  }, [open]);

  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const unlockedFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-[2px] transition-opacity duration-200 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-heading"
        aria-hidden={!open}
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-cream border-l border-hairline shadow-[var(--shadow-drawer)] flex flex-col transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
          <div className="flex items-baseline gap-2.5">
            <h2 id="cart-drawer-heading" className="font-editorial text-2xl font-normal text-charcoal">
              Your Bag
            </h2>
            <span className="text-xs text-charcoal-muted tabular-nums">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-charcoal-soft hover:bg-linen hover:text-charcoal transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Complimentary Shipping Progress Bar */}
        <div className="px-6 py-3.5 bg-blush-soft/45 border-b border-hairline/80">
          <p className="text-xs font-medium text-charcoal mb-2" aria-live="polite">
            {subtotal === 0
              ? `Complimentary shipping on orders above ${formatINR(FREE_SHIPPING_THRESHOLD)}`
              : unlockedFreeShipping
                ? 'Complimentary shipping unlocked on your order'
                : `Add ${formatINR(remaining)} more for complimentary shipping`}
          </p>
          <div className="w-full h-1.5 rounded-full bg-white/90 overflow-hidden">
            <div
              className={`h-full rounded-full transition-[width] duration-300 ease-out ${
                unlockedFreeShipping ? 'bg-charcoal' : 'bg-gold'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <div className="w-14 h-14 rounded-full bg-linen border border-hairline flex items-center justify-center text-charcoal-muted mb-4">
              <ShoppingBag className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-editorial text-xl text-charcoal mb-1.5">Your bag is currently empty</h3>
            <p className="text-sm text-charcoal-muted mb-6 max-w-xs">
              Select a shade or size from our collection to start building your calm daily ritual.
            </p>
            <a
              href="#catalog"
              onClick={onClose}
              className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-charcoal text-cream text-sm font-medium hover:bg-[#2F2B28] transition-colors"
            >
              Explore Collection
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map(({ product, variant, qty }) => (
                <div
                  key={cartItemKey(product.id, variant.id)}
                  className="flex gap-3.5 pb-4 border-b border-hairline/75 last:border-b-0"
                >
                  <div className="w-20 h-16 rounded-xl overflow-hidden border border-hairline/80 shrink-0">
                    <ProductArtwork product={product} variant={variant} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-charcoal leading-snug truncate">
                        {product.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id, variant.id)}
                        aria-label={`Remove ${product.name} (${variant.label})`}
                        className="text-charcoal-muted hover:text-charcoal p-0.5 shrink-0 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-charcoal-muted mt-0.5">
                      {variant.swatchHex && (
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full ring-1 ring-black/15 shrink-0"
                          style={{ backgroundColor: variant.swatchHex }}
                        />
                      )}
                      <span className="truncate">{variant.label}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatINR(variant.price)}</span>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-hairline rounded-full bg-white h-8 px-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, variant.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-charcoal hover:text-gold-ink"
                        >
                          <Minus className="w-3 h-3" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, variant.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-charcoal hover:text-gold-ink"
                        >
                          <Plus className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-charcoal tabular-nums">
                        {formatINR(variant.price * qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Summary */}
            <div className="px-6 py-5 bg-white border-t border-hairline space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-charcoal-soft">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-charcoal">{formatINR(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-charcoal-soft">
                  <span>Shipping</span>
                  <span className="tabular-nums font-medium text-charcoal">
                    {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                  </span>
                </div>
                <div className="pt-2.5 mt-2 border-t border-hairline flex items-center justify-between text-base">
                  <span className="font-semibold text-charcoal">Estimated Total</span>
                  <span className="tabular-nums font-semibold text-charcoal">{formatINR(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenOrderSummary}
                className="w-full h-12 rounded-full bg-charcoal text-cream text-sm font-medium tracking-wide hover:bg-[#2F2B28] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                <span>Request Order / Copy Summary</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onClearCart}
                className="w-full text-xs text-charcoal-muted hover:text-charcoal py-1 transition-colors"
              >
                Clear Bag
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
