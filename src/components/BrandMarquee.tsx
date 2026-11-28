import { STORE_CONFIG } from '../data/storeConfig';

const REPEAT_COUNT = 6;

function LogoTrackGroup({ isDuplicate = false }: { isDuplicate?: boolean }) {
  return (
    <div
      aria-hidden={isDuplicate}
      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 lg:gap-16 lg:pr-16"
    >
      {Array.from({ length: REPEAT_COUNT }).map((_, index) => (
        <span
          key={index}
          className="relative block h-9 w-[114px] shrink-0 overflow-hidden select-none sm:h-11 sm:w-[139px] lg:h-12 lg:w-[152px]"
        >
          <img
            src={STORE_CONFIG.horizontalLogoUrl}
            alt={isDuplicate ? '' : STORE_CONFIG.fullBrandTitle}
            decoding="async"
            referrerPolicy="no-referrer"
            className="sugar-horizontal-logo-img object-contain"
          />
        </span>
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section
      aria-label="Sugar Food — Doces Gourmet"
      className="w-full overflow-hidden whitespace-nowrap bg-[#236442] py-4 sm:py-5"
    >
      <div className="brand-marquee-track">
        <LogoTrackGroup />
        <LogoTrackGroup isDuplicate />
      </div>
    </section>
  );
}
