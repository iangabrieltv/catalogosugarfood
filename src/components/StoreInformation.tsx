import { ChefHat, CreditCard, Gift, Hourglass, Settings } from 'lucide-react';
import { STORE_CONFIG, STORE_INFO_BLOCKS } from '../data/storeConfig';
import { StoreInfoKey } from '../types/catalog';

const INFO_ICONS: Record<StoreInfoKey, typeof CreditCard> = {
  'como-funciona': CreditCard,
  producao: ChefHat,
  'mimos-corporativos': Gift,
  'itens-limitados': Hourglass,
};

export function StoreInformation() {
  const { infoSection } = STORE_CONFIG;

  const renderEditorialTitle = (title: string) => {
    const match = title.match(/^(Informações)\s+(de)\s+(encomenda)$/i);
    if (match) {
      return (
        <>
          <span className="block whitespace-nowrap font-normal">
            {match[1]} {match[2]}
          </span>
          <em className="block font-normal italic text-[#E7C273]">
            {match[3]}
          </em>
        </>
      );
    }

    const lastSpaceIdx = title.lastIndexOf(' ');
    if (lastSpaceIdx > 0) {
      return (
        <>
          <span className="block">{title.slice(0, lastSpaceIdx)}</span>
          <em className="block font-semibold italic text-[#E7C273]">
            {title.slice(lastSpaceIdx + 1)}
          </em>
        </>
      );
    }

    return title;
  };

  return (
    <section
      id="informacoes"
      aria-labelledby="info-heading"
      className="perf-section bg-[#B92835] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[780px] px-5 sm:px-8">
        {/* Cabeçalho editorial alinhado à esquerda */}
        <div className="max-w-[44ch]">
          <div className="flex items-center gap-3 sm:gap-3.5">
            <p className="whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/90 sm:text-xs sm:tracking-[0.2em]">
              {infoSection.kicker}
            </p>
            <span className="h-px w-10 shrink-0 bg-white/45 sm:w-20" aria-hidden="true" />
          </div>

          <h2
            id="info-heading"
            className="editorial-serif-display mt-3 [font-family:Georgia] text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.02em] text-white min-[390px]:text-[2.3rem] sm:text-[3rem] lg:text-[3.35rem]"
          >
            {renderEditorialTitle(infoSection.title)}
          </h2>

          <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.55] text-white/90 sm:max-w-[44ch] sm:text-base">
            {infoSection.description}
          </p>
        </div>

        {/* Blocos verticais 01, 02 e 03 com separadores horizontais delicados */}
        <div className="mt-9 sm:mt-11">
          {STORE_INFO_BLOCKS.map((block, index) => {
            const IconComponent = INFO_ICONS[block.id];
            const isLast = index === STORE_INFO_BLOCKS.length - 1;

            return (
              <article
                key={block.id}
                className={`py-6 sm:py-7 ${
                  !isLast ? 'border-b border-white/20' : 'pb-0'
                }`}
              >
                <div className="flex items-center gap-3.5 text-[#E7C273]">
                  <IconComponent
                    className="h-6 w-6 shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="h-5 w-px bg-white/35" aria-hidden="true" />
                  <span className="text-[15px] font-semibold tabular-nums tracking-[0.04em] text-[#E7C273]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-2.5 [font-family:Georgia] text-[1.85rem] font-semibold leading-[1.12] tracking-[-0.015em] text-white sm:text-[2.1rem]">
                  {block.title}
                </h3>

                <p className="mt-2.5 max-w-[44ch] text-[15px] leading-[1.55] text-white/85 sm:text-base">
                  {block.summary}
                </p>

                {block.pendingNote && (
                  <div className="mt-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-3.5 py-1.5 text-[13px] font-medium text-white">
                      <Settings
                        className="h-3.5 w-3.5 shrink-0 text-[#E7C273]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{block.pendingNote}</span>
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
