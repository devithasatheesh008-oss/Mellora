import { useId } from 'react';
import type { Product, ProductVariant } from '../data/products';
import { shiftHex } from '../utils/format';

interface ProductArtworkProps {
  product: Product;
  variant: ProductVariant;
  className?: string;
}

/**
 * Self-contained studio SVG illustration for each Aura Beauty product.
 * Dynamically adapts its tint to the selected shade/variant swatchHex so
 * switching shades updates the product preview immediately.
 */
export function ProductArtwork({ product, variant, className = 'w-full h-full' }: ProductArtworkProps) {
  const rawId = useId();
  const uid = `aura_${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const accent = variant.swatchHex || '#C49052';
  const accentLight = shiftHex(accent, 42);
  const accentDark = shiftHex(accent, -46);
  const bg = product.stageBg;
  const l1 = product.labelLine1;
  const l2 = product.labelLine2;

  const isRosePalette = product.illustration === 'palette' && variant.id === 'rose-quartz';

  return (
    <svg
      viewBox="0 0 320 240"
      className={`${className} block`}
      role="img"
      aria-label={`${product.name} in ${variant.label}`}
    >
      <rect width="320" height="240" fill={bg} />

      {(product.illustration === 'serum' || product.illustration === 'hairoil') && (
        <>
          <defs>
            <linearGradient id={`${uid}_body`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accentDark} />
              <stop offset="28%" stopColor={accentLight} />
              <stop offset="56%" stopColor={accent} />
              <stop offset="100%" stopColor={accentDark} />
            </linearGradient>
            <linearGradient id={`${uid}_gold`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7B3C" />
              <stop offset="35%" stopColor="#E6CE97" />
              <stop offset="100%" stopColor="#84642C" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="212" rx="48" ry="8" fill="#4A3C31" opacity="0.14" />
          <path d="M148 54 C148 34 153 26 160 26 C167 26 172 34 172 54 Z" fill="#1C1C1C" />
          <rect x="142" y="54" width="36" height="16" rx="2" fill={`url(#${uid}_gold)`} />
          <rect x="148" y="70" width="24" height="18" fill={`url(#${uid}_body)`} />
          <path
            d="M126 108 C126 92 138 86 148 86 L172 86 C182 86 194 92 194 108 L194 198 C194 206 188 212 180 212 L140 212 C132 212 126 206 126 198 Z"
            fill={`url(#${uid}_body)`}
          />
          <rect x="134" y="106" width="7" height="96" rx="3.5" fill="#FFFDF8" opacity="0.32" />
          <rect x="133" y="128" width="54" height="60" rx="1.5" fill="#FAF8F5" />
          <text x="160" y="147" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="9.5" letterSpacing="1.6" fill="#1C1C1C">
            AURA
          </text>
          <line x1="150" y1="153" x2="170" y2="153" stroke="#C5A059" strokeWidth="0.9" />
          <text x="160" y="166" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="6.4" letterSpacing="1" fill="#5B534D">
            {l1}
          </text>
          <text x="160" y="176" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="6.4" letterSpacing="1" fill="#5B534D">
            {l2}
          </text>
        </>
      )}

      {(product.illustration === 'jar' || product.illustration === 'maskjar') && (
        <>
          <defs>
            <linearGradient id={`${uid}_jar`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={shiftHex(accent, -16)} />
              <stop offset="28%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor={accent} />
              <stop offset="100%" stopColor={shiftHex(accent, -28)} />
            </linearGradient>
            <linearGradient id={`${uid}_cap`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7B3C" />
              <stop offset="32%" stopColor="#E7CE98" />
              <stop offset="100%" stopColor="#84642C" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="196" rx="70" ry="10" fill="#4A3C31" opacity="0.14" />
          <path
            d="M98 112 L222 112 L220 184 C220 192 212 197 202 197 L118 197 C108 197 100 192 100 184 Z"
            fill={`url(#${uid}_jar)`}
            stroke="#DDD3C9"
            strokeWidth="0.8"
          />
          <rect
            x="94"
            y="88"
            width="132"
            height="26"
            rx="3"
            fill={product.illustration === 'maskjar' ? '#23211F' : `url(#${uid}_cap)`}
          />
          <ellipse cx="160" cy="88" rx="66" ry="7" fill={product.illustration === 'maskjar' ? '#3E3A36' : '#EEDAA8'} />
          <rect x="116" y="130" width="88" height="46" rx="1.5" fill="#FAF8F5" />
          <text x="160" y="148" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="10.5" letterSpacing="1.6" fill="#1C1C1C">
            AURA
          </text>
          <text x="160" y="162" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="6.4" letterSpacing="1" fill="#5D554E">
            {l1} {l2}
          </text>
        </>
      )}

      {(product.illustration === 'pump' || product.illustration === 'foundation') && (
        <>
          <defs>
            <linearGradient id={`${uid}_fnd`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accentDark} />
              <stop offset="28%" stopColor={accentLight} />
              <stop offset="68%" stopColor={accent} />
              <stop offset="100%" stopColor={accentDark} />
            </linearGradient>
            <linearGradient id={`${uid}_gold`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7B3C" />
              <stop offset="35%" stopColor="#E6CE97" />
              <stop offset="100%" stopColor="#84642C" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="212" rx="46" ry="8" fill="#4A3C31" opacity="0.14" />
          <path d="M148 54 L182 54 C185 54 185 60 182 60 L166 60 L166 66 L154 66 L154 60 L148 60 Z" fill="#1C1C1C" />
          <rect
            x="143"
            y="64"
            width="34"
            height="22"
            rx="2"
            fill={product.illustration === 'foundation' ? `url(#${uid}_gold)` : '#23211F'}
          />
          <rect x="128" y="86" width="64" height="124" rx="6" fill={`url(#${uid}_fnd)`} stroke="#DFD5CA" strokeWidth="0.8" />
          <rect x="136" y="96" width="8" height="104" rx="4" fill="#FFFFFF" opacity="0.34" />
          <rect x="134" y="122" width="52" height="58" rx="1.5" fill="#FAF8F5" />
          <text x="160" y="142" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="9.5" letterSpacing="1.5" fill="#1C1C1C">
            AURA
          </text>
          <line x1="149" y1="148" x2="171" y2="148" stroke="#C5A059" strokeWidth="0.8" />
          <text x="160" y="160" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="5.6" letterSpacing="0.9" fill="#5D554E">
            {l1}
          </text>
          <text x="160" y="170" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="5.6" letterSpacing="0.9" fill="#5D554E">
            {l2}
          </text>
        </>
      )}

      {(product.illustration === 'mist' || product.illustration === 'tonic') && (
        <>
          <defs>
            <linearGradient id={`${uid}_mst`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={shiftHex(accent, -18)} />
              <stop offset="30%" stopColor="#FCF9F5" />
              <stop offset="72%" stopColor={accent} />
              <stop offset="100%" stopColor={shiftHex(accent, -30)} />
            </linearGradient>
            <linearGradient id={`${uid}_cap`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B08D4B" />
              <stop offset="38%" stopColor="#EAD4A2" />
              <stop offset="100%" stopColor="#8C6B32" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="212" rx="40" ry="7" fill="#4A3C31" opacity="0.14" />
          <rect x="142" y="34" width="36" height="44" rx="2" fill={`url(#${uid}_cap)`} />
          <line x1="142" y1="70" x2="178" y2="70" stroke="#8C6B32" strokeWidth="0.9" opacity="0.5" />
          <path
            d="M132 90 C132 82 140 78 148 78 L172 78 C180 78 188 82 188 90 L188 204 C188 209 183 212 178 212 L142 212 C137 212 132 209 132 204 Z"
            fill={`url(#${uid}_mst)`}
            stroke="#DCD3C8"
            strokeWidth="0.8"
          />
          <rect x="139" y="96" width="6" height="106" rx="3" fill="#FFFFFF" opacity="0.48" />
          <rect x="136" y="122" width="48" height="62" rx="1.5" fill="#FAF8F5" />
          <text x="160" y="142" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="9" letterSpacing="1.4" fill="#1C1C1C">
            AURA
          </text>
          <line x1="150" y1="148" x2="170" y2="148" stroke="#C5A059" strokeWidth="0.8" />
          <text x="160" y="162" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="5.6" letterSpacing="0.9" fill="#5D554E">
            {l1}
          </text>
          <text x="160" y="172" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="5.6" letterSpacing="0.9" fill="#5D554E">
            {l2}
          </text>
        </>
      )}

      {product.illustration === 'compact' && (
        <>
          <defs>
            <linearGradient id={`${uid}_blush`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accentLight} />
              <stop offset="55%" stopColor={accent} />
              <stop offset="100%" stopColor={accentDark} />
            </linearGradient>
            <linearGradient id={`${uid}_mir`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F6F2EE" />
              <stop offset="48%" stopColor="#E2DDD7" />
              <stop offset="52%" stopColor="#FAF8F6" />
              <stop offset="100%" stopColor="#D7D1C9" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="202" rx="68" ry="12" fill="#4A3C31" opacity="0.14" />
          <ellipse cx="160" cy="96" rx="56" ry="48" fill="#1C1C1C" />
          <ellipse cx="160" cy="96" rx="52" ry="44" fill="#C5A059" />
          <ellipse cx="160" cy="96" rx="46" ry="38" fill={`url(#${uid}_mir)`} />
          <ellipse cx="160" cy="172" rx="60" ry="30" fill="#1C1C1C" />
          <ellipse cx="160" cy="168" rx="58" ry="27" fill="#C5A059" />
          <ellipse cx="160" cy="168" rx="48" ry="21" fill={`url(#${uid}_blush)`} />
          <path d="M126 167 C146 156 174 156 194 167" fill="none" stroke="#FFF4F4" strokeWidth="1.2" opacity="0.45" />
          <rect x="148" y="138" width="24" height="6" rx="2" fill="#C5A059" />
        </>
      )}

      {product.illustration === 'stick' && (
        <>
          <defs>
            <linearGradient id={`${uid}_stk`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accentDark} />
              <stop offset="35%" stopColor={accentLight} />
              <stop offset="75%" stopColor={accent} />
              <stop offset="100%" stopColor={accentDark} />
            </linearGradient>
            <linearGradient id={`${uid}_gold`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7B3C" />
              <stop offset="35%" stopColor="#E7CE98" />
              <stop offset="100%" stopColor="#84642C" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="212" rx="34" ry="7" fill="#4A3C31" opacity="0.14" />
          <path d="M137 104 L137 64 C137 46 183 46 183 64 L183 104 Z" fill={`url(#${uid}_stk)`} />
          <ellipse cx="160" cy="60" rx="18" ry="7" fill="#FFF8EB" opacity="0.6" />
          <rect x="134" y="102" width="52" height="18" fill={`url(#${uid}_gold)`} />
          <rect x="132" y="120" width="56" height="90" rx="3" fill="#FAF8F5" stroke="#DFD5C9" strokeWidth="1" />
          <rect x="132" y="200" width="56" height="10" rx="1" fill={`url(#${uid}_gold)`} />
          <text x="160" y="156" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="10" letterSpacing="1.6" fill="#1C1C1C">
            AURA
          </text>
          <text x="160" y="170" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="5.8" letterSpacing="1" fill="#6E6660">
            {l1} {l2}
          </text>
        </>
      )}

      {product.illustration === 'lipstick' && (
        <>
          <defs>
            <linearGradient id={`${uid}_lip`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accentDark} />
              <stop offset="35%" stopColor={accentLight} />
              <stop offset="72%" stopColor={accent} />
              <stop offset="100%" stopColor={accentDark} />
            </linearGradient>
            <linearGradient id={`${uid}_gold`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7B3C" />
              <stop offset="32%" stopColor="#E7CE98" />
              <stop offset="100%" stopColor="#84642C" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="212" rx="32" ry="7" fill="#4A3C31" opacity="0.16" />
          <path d="M144 96 L144 58 C144 45 171 38 176 53 L176 96 Z" fill={`url(#${uid}_lip)`} />
          <ellipse cx="160" cy="54" rx="14.5" ry="7" transform="rotate(-16 160 54)" fill={accentLight} opacity="0.88" />
          <rect x="140" y="96" width="40" height="36" fill={`url(#${uid}_gold)`} />
          <rect x="135" y="132" width="50" height="72" rx="2" fill="#23211F" />
          <rect x="142" y="134" width="6" height="68" fill="#4B4642" opacity="0.45" />
          <rect x="135" y="200" width="50" height="10" rx="1" fill={`url(#${uid}_gold)`} />
          <text x="160" y="170" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="8.5" letterSpacing="1.6" fill="#E6CE97">
            AURA
          </text>
        </>
      )}

      {product.illustration === 'lipoil' && (
        <>
          <defs>
            <linearGradient id={`${uid}_oil`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accentDark} />
              <stop offset="30%" stopColor={accentLight} />
              <stop offset="68%" stopColor={accent} />
              <stop offset="100%" stopColor={accentDark} />
            </linearGradient>
            <linearGradient id={`${uid}_gold`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7B3C" />
              <stop offset="32%" stopColor="#E7CE98" />
              <stop offset="100%" stopColor="#84642C" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="212" rx="34" ry="7" fill="#4A3C31" opacity="0.14" />
          <rect x="143" y="38" width="34" height="58" rx="4" fill={`url(#${uid}_gold)`} />
          <rect x="136" y="96" width="48" height="114" rx="12" fill={`url(#${uid}_oil)`} stroke="#E3C7C8" strokeWidth="1" />
          <rect x="144" y="106" width="7" height="92" rx="3.5" fill="#FFFFFF" opacity="0.46" />
          <rect x="140" y="138" width="40" height="36" rx="2" fill="#FAF8F5" opacity="0.92" />
          <text x="160" y="155" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="8.2" letterSpacing="1.2" fill="#1C1C1C">
            AURA
          </text>
          <text x="160" y="166" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="5" letterSpacing="0.8" fill="#5D554E">
            LIP OIL
          </text>
        </>
      )}

      {product.illustration === 'balm' && (
        <>
          <defs>
            <linearGradient id={`${uid}_blm`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accentLight} />
              <stop offset="55%" stopColor={accent} />
              <stop offset="100%" stopColor={accentDark} />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="196" rx="58" ry="11" fill="#4A3C31" opacity="0.15" />
          <path
            d="M110 132 L210 132 L206 184 C206 193 196 197 182 197 L138 197 C124 197 114 193 114 184 Z"
            fill="#FAF8F5"
            stroke="#DDD3C9"
            strokeWidth="1"
          />
          <ellipse cx="160" cy="132" rx="50" ry="18" fill="#FAF8F5" stroke="#DFD5CA" strokeWidth="1" />
          <ellipse cx="160" cy="132" rx="41" ry="13.5" fill={`url(#${uid}_blm)`} />
          <ellipse cx="148" cy="128" rx="12" ry="3.5" fill="#FFFFFF" opacity="0.45" />
          <text x="160" y="168" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="10" letterSpacing="1.6" fill="#1C1C1C">
            AURA
          </text>
          <text x="160" y="180" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="5.6" letterSpacing="1" fill="#6E6660">
            {l1} {l2}
          </text>
        </>
      )}

      {product.illustration === 'palette' && (
        <>
          <ellipse cx="160" cy="204" rx="102" ry="10" fill="#4A3C31" opacity="0.15" />
          <rect x="64" y="64" width="192" height="136" rx="8" fill="#23211F" />
          <rect x="68" y="68" width="184" height="128" rx="6" fill="none" stroke="#C5A059" strokeWidth="1" />
          <g>
            <rect x="82" y="82" width="46" height="31" rx="2" fill={isRosePalette ? '#F4E5E6' : '#EFE4DA'} />
            <rect x="137" y="82" width="46" height="31" rx="2" fill={isRosePalette ? '#E4C1C3' : '#D8BBAE'} />
            <rect x="192" y="82" width="46" height="31" rx="2" fill={isRosePalette ? '#CE9CA0' : '#C9A389'} />
            <rect x="82" y="120" width="46" height="31" rx="2" fill={isRosePalette ? '#D8A2A8' : '#D4A5A5'} />
            <rect x="137" y="120" width="46" height="31" rx="2" fill={isRosePalette ? '#B97F88' : '#B68B72'} />
            <rect x="192" y="120" width="46" height="31" rx="2" fill={isRosePalette ? '#8D5864' : '#8B6350'} />
            <rect x="82" y="158" width="46" height="26" rx="2" fill={isRosePalette ? '#D4B09B' : '#C5A059'} />
            <rect x="137" y="158" width="46" height="26" rx="2" fill={isRosePalette ? '#A76E7A' : '#9E6E6F'} />
            <rect x="192" y="158" width="46" height="26" rx="2" fill={isRosePalette ? '#5A3A44' : '#4F3B34'} />
          </g>
          <line x1="88" y1="88" x2="108" y2="88" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.55" />
          <line x1="88" y1="164" x2="112" y2="164" stroke="#FFF4D8" strokeWidth="1.4" opacity="0.6" />
        </>
      )}

      {product.illustration === 'mascara' && (
        <>
          <defs>
            <linearGradient id={`${uid}_tube`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={shiftHex(accent, -16)} />
              <stop offset="32%" stopColor={shiftHex(accent, 38)} />
              <stop offset="68%" stopColor={accent} />
              <stop offset="100%" stopColor={shiftHex(accent, -22)} />
            </linearGradient>
            <linearGradient id={`${uid}_gold`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7B3C" />
              <stop offset="35%" stopColor="#E7CE98" />
              <stop offset="100%" stopColor="#84642C" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="212" rx="44" ry="7" fill="#4A3C31" opacity="0.14" />
          <rect x="122" y="64" width="28" height="146" rx="6" fill={`url(#${uid}_tube)`} />
          <rect x="122" y="110" width="28" height="8" fill={`url(#${uid}_gold)`} />
          <text
            x="136"
            y="168"
            textAnchor="middle"
            fontFamily="Playfair Display, Georgia, serif"
            fontSize="7.5"
            letterSpacing="1.4"
            fill="#E7CE98"
            transform="rotate(-90 136 168)"
          >
            AURA BEAUTY
          </text>
          <rect x="174" y="42" width="18" height="58" rx="4" fill={`url(#${uid}_gold)`} />
          <line x1="183" y1="100" x2="183" y2="198" stroke="#2D2A27" strokeWidth="2.5" />
          <path
            d="M177 164 L189 164 M175 170 L191 170 M176 176 L190 176 M175 182 L191 182 M176 188 L190 188 M177 194 L189 194"
            stroke={accent}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}

      {product.illustration === 'pencil' && (
        <>
          <ellipse cx="160" cy="206" rx="68" ry="8" fill="#4A3C31" opacity="0.12" />
          <g transform="rotate(-32 160 128)">
            <rect x="54" y="122" width="188" height="12" rx="3" fill="#2A2421" />
            <rect x="138" y="122" width="16" height="12" fill="#C5A059" />
            <rect x="242" y="122" width="18" height="12" rx="2" fill="#C5A059" />
            <polygon points="54,122 32,128 54,134" fill={accent} />
            <polygon points="39,126 32,128 39,130" fill={accentDark} />
            <line x1="260" y1="128" x2="290" y2="128" stroke="#4D4744" strokeWidth="1.8" />
            <path
              d="M266 122 L266 134 M271 121 L271 135 M276 121 L276 135 M281 122 L281 134 M286 123 L286 133"
              stroke="#2D2724"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <text x="196" y="131" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="6.8" letterSpacing="1.2" fill="#E6CE97">
              AURA
            </text>
          </g>
        </>
      )}
    </svg>
  );
}
