import { STORE_CONFIG } from '../data/storeConfig';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { footer } = STORE_CONFIG;

  return (
    <footer className="perf-section relative overflow-hidden border-t border-white/10 bg-[#1A4B31] px-6 py-16 text-white sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
        {/* Logo oficial centralizada */}
        <BrandLogo variant="light" orientation="horizontal" size="sm" />

        {/* Frase principal em serifada editorial */}
        <p className="editorial-serif-display mt-8 [font-family:Georgia] text-[2rem] font-normal leading-[1.15] tracking-[-0.015em] text-white sm:mt-10 sm:text-[2.6rem] lg:text-[2.95rem]">
          Repartir{' '}
          <em className="font-normal italic text-[#E7C273]">afeto.</em>
        </p>

        {/* Mensagem de encerramento */}
        <p className="mt-4 max-w-[33ch] text-[14.5px] font-normal leading-[1.65] text-white/80 sm:mt-5 sm:max-w-[44ch] sm:text-[15.5px]">
          {footer.christmasMessage}
        </p>

        {/* Linha fina dourada discreta */}
        <span
          aria-hidden="true"
          className="mt-9 h-px w-12 bg-[#E7C273]/45 sm:mt-10"
        />

        {/* Assinatura discreta de marca */}
        <p className="mt-6 text-[10.5px] font-medium uppercase tracking-[0.26em] text-white/60 sm:text-[11px]">
          SUGAR FOOD · DOCES GOURMET
        </p>
      </div>
    </footer>
  );
}
