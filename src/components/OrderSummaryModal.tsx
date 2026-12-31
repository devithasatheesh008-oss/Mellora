import { useMemo, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { formatINR } from '../utils/format';
import type { ResolvedCartItem } from './CartDrawer';

interface OrderSummaryModalProps {
  open: boolean;
  items: ResolvedCartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  orderRef: string;
  onClose: () => void;
  onClearCartAndClose: () => void;
}

export function OrderSummaryModal({
  open,
  items,
  subtotal,
  shippingFee,
  total,
  orderRef,
  onClose,
  onClearCartAndClose,
}: OrderSummaryModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  const summaryText = useMemo(() => {
    const lines = [
      `Aura Beauty — Order Request (${orderRef})`,
      '----------------------------------------',
      ...items.map(
        ({ product, variant, qty }) =>
          `${qty}× ${product.name} (${variant.label}) — ${formatINR(variant.price * qty)}`,
      ),
      '----------------------------------------',
      `Subtotal: ${formatINR(subtotal)}`,
      `Shipping: ${shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}`,
      `Estimated Total: ${formatINR(total)}`,
    ];

    if (customerName.trim()) {
      lines.push(`Name: ${customerName.trim()}`);
    }
    if (customerCity.trim()) {
      lines.push(`City / Pin Code: ${customerCity.trim()}`);
    }
    if (customerNote.trim()) {
      lines.push(`Note: ${customerNote.trim()}`);
    }

    lines.push('Prices in INR (₹), inclusive of applicable taxes.');
    return lines.join('\n');
  }, [orderRef, items, subtotal, shippingFee, total, customerName, customerCity, customerNote]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-summary-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/45 backdrop-blur-[2px]"
    >
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-cream border border-hairline rounded-2xl p-6 sm:p-7 shadow-[var(--shadow-editorial)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order summary"
          className="absolute top-4 right-4 w-9 h-9 rounded-full text-charcoal-muted hover:bg-linen hover:text-charcoal flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <p className="text-xs font-medium tracking-[0.14em] uppercase text-gold-ink mb-2">
          Static Order Request · {orderRef}
        </p>
        <h3 id="order-summary-title" className="font-editorial text-2xl sm:text-3xl text-charcoal mb-2">
          Copy Your Order Summary
        </h3>
        <p className="text-sm text-charcoal-muted mb-5">
          No online payment is processed on this storefront. Copy the summary below to share with concierge via email or message.
        </p>

        {/* Optional Customer Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <div>
            <label htmlFor="order-name" className="block text-xs font-medium text-charcoal-soft mb-1">
              Your Name (optional)
            </label>
            <input
              id="order-name"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g., Ananya Rao"
              className="w-full h-9 px-3 rounded-lg bg-white border border-hairline text-sm text-charcoal placeholder:text-charcoal-muted/65 focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="order-city" className="block text-xs font-medium text-charcoal-soft mb-1">
              City / PIN (optional)
            </label>
            <input
              id="order-city"
              type="text"
              value={customerCity}
              onChange={(e) => setCustomerCity(e.target.value)}
              placeholder="e.g., Mumbai 400050"
              className="w-full h-9 px-3 rounded-lg bg-white border border-hairline text-sm text-charcoal placeholder:text-charcoal-muted/65 focus:border-gold"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="order-note" className="block text-xs font-medium text-charcoal-soft mb-1">
              Shade or Gift Note (optional)
            </label>
            <input
              id="order-note"
              type="text"
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="e.g., Please include gift wrap"
              className="w-full h-9 px-3 rounded-lg bg-white border border-hairline text-sm text-charcoal placeholder:text-charcoal-muted/65 focus:border-gold"
            />
          </div>
        </div>

        {/* Copyable Summary Text Box */}
        <div className="bg-white border border-hairline rounded-xl p-4 mb-5">
          <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed text-charcoal tabular-nums">
            {summaryText}
          </pre>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className={`flex-1 h-11 px-5 rounded-full text-cream text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
              copied ? 'bg-gold-ink' : 'bg-charcoal hover:bg-[#2F2B28]'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Summary Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Order Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClearCartAndClose}
            className="h-11 px-5 rounded-full bg-white border border-hairline text-charcoal-soft text-sm font-medium hover:border-charcoal/40 hover:text-charcoal transition-colors whitespace-nowrap"
          >
            Finish &amp; Clear Bag
          </button>
        </div>
      </div>
    </div>
  );
}
