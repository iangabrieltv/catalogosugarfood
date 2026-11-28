import { STORE_CONFIG } from '../data/storeConfig';
import { BrandLogo } from './BrandLogo';

export function BrandStrip() {
  return (
    <section
      aria-label="Identidade Sugar Food"
      className="border-y border-[#1A4B31] bg-[#236442] py-9 text-white sm:py-11"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 shrink-0">
          <BrandLogo variant="light" size="md" />
          <div className="hidden h-14 w-px bg-white/20 sm:block" aria-hidden="true" />
        </div>

        <div className="max-w-[54ch]">
          <p className="text-xs font-medium tracking-[0.12em] text-white/75">
            {STORE_CONFIG.brandStrip.seasonLabel}
          </p>
          <p className="mt-1.5 font-serif text-xl font-medium italic leading-snug text-white sm:text-2xl">
            {STORE_CONFIG.brandStrip.message}
          </p>
        </div>
      </div>
    </section>
  );
}
