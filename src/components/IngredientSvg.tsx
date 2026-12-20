import type { SeasonalIngredient } from '../data/gastronomyData';

interface IngredientSvgProps {
  variant: SeasonalIngredient['svgVariant'];
}

export function IngredientSvg({ variant }: IngredientSvgProps) {
  switch (variant) {
    case 'tucupi':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#14532D]" fill="none" aria-hidden="true">
          <path d="M34 12h12v8l7 10v34a4 4 0 0 1-4 4H31a4 4 0 0 1-4-4V30l7-10v-8Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M32 12h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M27 44h26" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="40" cy="54" r="4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'azeite':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#14532D]" fill="none" aria-hidden="true">
          <path d="M18 58c12-16 26-26 44-36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M32 42c-6-6-6-13 0-17 4 4 4 11 0 17Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M46 32c-5-6-4-13 2-16 4 4 3 11-2 16Z" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="44" cy="46" rx="4.5" ry="6" transform="rotate(-25 44 46)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="56" cy="36" rx="4" ry="5.5" transform="rotate(-25 56 36)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'sal':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#14532D]" fill="none" aria-hidden="true">
          <polygon points="40,14 60,34 40,54 20,34" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="40,24 50,34 40,44 30,34" stroke="currentColor" strokeWidth="1.2" />
          <polygon points="24,52 32,60 24,68 16,60" stroke="currentColor" strokeWidth="1.3" />
          <polygon points="56,50 64,58 56,66 48,58" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'cogumelo':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#14532D]" fill="none" aria-hidden="true">
          <path d="M16 40c0-14 11-24 24-24s24 10 24 24H16Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M34 40v22a6 6 0 0 0 12 0V40" stroke="currentColor" strokeWidth="1.5" />
          <path d="M26 40c2-5 6-9 10-12M44 28c4 3 8 7 10 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'cacau':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#14532D]" fill="none" aria-hidden="true">
          <path d="M40 12c12 8 18 20 18 30 0 12-8 22-18 26-10-4-18-14-18-26 0-10 6-22 18-30Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M40 12v56" stroke="currentColor" strokeWidth="1.2" />
          <path d="M33 24c-4 10-4 24 0 34M47 24c4 10 4 24 0 34" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'queijo':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#14532D]" fill="none" aria-hidden="true">
          <path d="M14 42L56 22l10 14H14v6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M14 42h52v18H14V42Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="28" cy="51" r="2.5" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="44" cy="49" r="3" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="56" cy="53" r="2" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
  }
}
