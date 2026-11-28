import { STORE_CONFIG } from '../data/storeConfig';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  orientation?: 'vertical' | 'horizontal';
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({
  variant = 'dark',
  orientation = 'vertical',
  showSubtitle = false,
  size = 'md',
}: BrandLogoProps) {
  if (STORE_CONFIG.horizontalLogoUrl && orientation === 'horizontal') {
    const toneClass = variant === 'light' ? '' : 'brightness-0 opacity-90';
    const horizontalClasses = {
      sm: 'h-8 w-[101px] sm:h-9 sm:w-[114px]',
      md: 'h-9 w-[114px] sm:h-11 sm:w-[139px]',
      lg: 'h-10 w-[126px] sm:h-12 sm:w-[152px]',
    }[size];

    return (
      <span
        className={`relative block shrink-0 overflow-hidden select-none ${horizontalClasses}`}
        aria-label={STORE_CONFIG.fullBrandTitle}
      >
        <img
          src={STORE_CONFIG.horizontalLogoUrl}
          alt={STORE_CONFIG.fullBrandTitle}
          referrerPolicy="no-referrer"
          className={`sugar-horizontal-logo-img object-contain ${toneClass}`}
        />
      </span>
    );
  }

  if (STORE_CONFIG.logoUrl) {
    const containerClasses = {
      sm: 'h-16 w-[62px]',
      md: 'h-24 w-[92px]',
      lg: 'h-28 w-[108px]',
    }[size];

    // On light backgrounds (#FFFFFF), the original white-on-transparent PNG is rendered
    // in dark charcoal ink via brightness-0 while keeping 100% of its original geometry.
    const toneClass = variant === 'light' ? '' : 'brightness-0 opacity-90';

    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden select-none ${containerClasses}`}
      >
        <img
          src={STORE_CONFIG.logoUrl}
          alt={STORE_CONFIG.fullBrandTitle}
          referrerPolicy="no-referrer"
          className={`h-full w-full scale-[1.42] object-contain ${toneClass}`}
        />
      </span>
    );
  }

  const textColor = variant === 'light' ? 'text-white' : 'text-stone-900';
  const subtitleColor = variant === 'light' ? 'text-white/85' : 'text-[#236442]';
  const accentColor = variant === 'light' ? 'text-white' : 'text-[#B92835]';
  const markBorder = variant === 'light' ? 'border-white/40' : 'border-[#236442]/30';

  const titleClasses = {
    sm: 'text-[1.35rem] leading-none',
    md: 'text-[1.65rem] leading-none',
    lg: 'text-[2rem] leading-none',
  }[size];

  const markClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
  }[size];

  return (
    <span className="inline-flex items-center gap-3 shrink-0 whitespace-nowrap">
      <span
        aria-hidden="true"
        className={`${markClasses} inline-flex items-center justify-center border ${markBorder} rounded-full font-serif font-semibold italic ${accentColor} shrink-0`}
      >
        SF
      </span>
      <span className="flex flex-col">
        <span
          className={`font-serif font-semibold tracking-tight ${titleClasses} ${textColor}`}
        >
          {STORE_CONFIG.brandName}
        </span>
        {showSubtitle && (
          <span className={`text-[11px] font-medium tracking-[0.12em] mt-1 ${subtitleColor}`}>
            {STORE_CONFIG.brandSubtitle}
          </span>
        )}
      </span>
    </span>
  );
}
