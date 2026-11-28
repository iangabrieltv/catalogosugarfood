import { useId } from 'react';

export function FavoritesBackdrop() {
  const uid = useId().replace(/:/g, '');
  const blurId = `foliage-blur-${uid}`;
  const berryMainId = `berry-main-${uid}`;
  const berryDeepId = `berry-deep-${uid}`;
  const pineDarkId = `pine-dark-${uid}`;
  const pineMidId = `pine-mid-${uid}`;

  return (
    <>
      {/* Folhagem natalina desfocada no canto superior esquerdo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 -left-5 z-0 h-44 w-44 select-none opacity-85 transform-gpu sm:-top-6 sm:-left-6 sm:h-60 sm:w-60 lg:-top-8 lg:-left-8 lg:h-76 lg:w-76"
      >
        <svg viewBox="0 0 320 320" fill="none" className="h-full w-full">
          <defs>
            <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8.5" />
            </filter>
            <radialGradient id={berryMainId} cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#E63B42" />
              <stop offset="52%" stopColor="#B8141C" />
              <stop offset="100%" stopColor="#6D080D" />
            </radialGradient>
            <radialGradient id={berryDeepId} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#CC1F26" />
              <stop offset="60%" stopColor="#940D13" />
              <stop offset="100%" stopColor="#58060A" />
            </radialGradient>
            <linearGradient id={pineDarkId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#143214" />
              <stop offset="65%" stopColor="#265421" />
              <stop offset="100%" stopColor="#427236" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id={pineMidId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#214A1D" />
              <stop offset="70%" stopColor="#386B2D" />
              <stop offset="100%" stopColor="#5B8948" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          <g filter={`url(#${blurId})`}>
            {/* Ramos de pinheiro irradiando do canto superior esquerdo */}
            <path
              d="M-12 -10 L185 38 L142 62 L212 88 L128 96 L172 152 L96 128 L112 208 L54 156 L38 238 L4 172 L-16 218 Z"
              fill={`url(#${pineDarkId})`}
            />
            <path
              d="M-6 -6 L160 18 L118 48 L192 64 L112 84 L152 132 L82 118 L92 186 L40 144 L22 212 L-8 156 Z"
              fill={`url(#${pineMidId})`}
            />

            {/* Pontas suaves douradas/claras discretas entre a folhagem */}
            <ellipse
              cx="174"
              cy="52"
              rx="18"
              ry="8"
              transform="rotate(24 174 52)"
              fill="#D8BD96"
              fillOpacity="0.65"
            />
            <ellipse
              cx="144"
              cy="116"
              rx="15"
              ry="7"
              transform="rotate(42 144 116)"
              fill="#DFC7A4"
              fillOpacity="0.6"
            />
            <ellipse
              cx="78"
              cy="170"
              rx="14"
              ry="7"
              transform="rotate(62 78 170)"
              fill="#D8BD96"
              fillOpacity="0.55"
            />

            {/* Frutas vermelhas natalinas em profundidade */}
            <circle cx="52" cy="48" r="34" fill={`url(#${berryMainId})`} />
            <circle cx="88" cy="74" r="24" fill={`url(#${berryDeepId})`} />
            <circle cx="26" cy="94" r="22" fill={`url(#${berryMainId})`} />
            <circle cx="104" cy="24" r="19" fill={`url(#${berryDeepId})`} />

            {/* Realce suave para volume tridimensional */}
            <circle cx="42" cy="36" r="11" fill="#F47A7E" fillOpacity="0.45" />
            <circle cx="81" cy="66" r="7" fill="#EC686C" fillOpacity="0.35" />
          </g>
        </svg>
      </div>

      {/* Divisória horizontal com ramo de pinheiro natalino iluminado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 w-full overflow-hidden select-none leading-none"
      >
        <img
          src="/assets/aistudio/pine_garland_lights.webp"
          alt=""
          width={1000}
          height={253}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="block h-auto w-full select-none sm:hidden"
        />

        <div className="hidden w-full items-end justify-center sm:flex sm:h-[128px] lg:h-[156px]">
          <img
            src="/assets/aistudio/pine_garland_lights.webp"
            alt=""
            width={1000}
            height={253}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="block h-full w-auto max-w-none shrink-0 select-none"
          />
          <img
            src="/assets/aistudio/pine_garland_lights.webp"
            alt=""
            width={1000}
            height={253}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="-ml-14 block h-full w-auto max-w-none shrink-0 select-none [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_100%)]"
          />
          <img
            src="/assets/aistudio/pine_garland_lights.webp"
            alt=""
            width={1000}
            height={253}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="-ml-14 hidden h-full w-auto max-w-none shrink-0 select-none [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_100%)] md:block"
          />
          <img
            src="/assets/aistudio/pine_garland_lights.webp"
            alt=""
            width={1000}
            height={253}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="-ml-14 hidden h-full w-auto max-w-none shrink-0 select-none [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_100%)] 2xl:block"
          />
        </div>
      </div>
    </>
  );
}
