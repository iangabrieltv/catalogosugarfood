import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import { ProductImage } from './ProductImage';

const HERO_ANIMATED_FALLBACK_URL = '/assets/aistudio/hero_loop.webp';

export function Hero() {
  const { hero } = STORE_CONFIG;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [useAnimatedFallback, setUseAnimatedFallback] = useState(false);

  useLayoutEffect(() => {
    const video = videoRef.current;
    if (!video || useAnimatedFallback) return;

    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('autoplay', '');
    video.setAttribute('loop', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('x5-playsinline', 'true');
    video.setAttribute('controlsList', 'nodownload nofullscreen noremoteplayback');
  }, [hero.videoUrl, useAnimatedFallback]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hero.videoUrl || useAnimatedFallback) return;

    let cancelled = false;

    const triggerFallback = () => {
      if (!cancelled) {
        setUseAnimatedFallback(true);
      }
    };

    const attemptPlay = () => {
      if (cancelled) return;
      video.muted = true;
      video.defaultMuted = true;

      if (!video.paused) return;

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((error: unknown) => {
          const errName =
            typeof error === 'object' && error !== null && 'name' in error
              ? String((error as { name?: string }).name)
              : '';
          if (errName === 'NotAllowedError') {
            triggerFallback();
          }
        });
      }
    };

    attemptPlay();

    const stallTimer = window.setTimeout(() => {
      if (!cancelled && !document.hidden && video.paused) {
        triggerFallback();
      }
    }, 650);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        attemptPlay();
      }
    };

    video.addEventListener('loadedmetadata', attemptPlay);
    video.addEventListener('loadeddata', attemptPlay);
    video.addEventListener('canplay', attemptPlay);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      window.clearTimeout(stallTimer);
      video.removeEventListener('loadedmetadata', attemptPlay);
      video.removeEventListener('loadeddata', attemptPlay);
      video.removeEventListener('canplay', attemptPlay);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [hero.videoUrl, useAnimatedFallback]);

  return (
    <section
      id="topo"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#240407] pt-20 pb-0 sm:pt-24 lg:pt-28"
    >
      {/* Vídeo animado em loop contínuo ocupando toda a área da Hero */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {hero.videoUrl && !useAnimatedFallback ? (
          <video
            ref={videoRef}
            src={hero.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            onEnded={(event) => {
              const video = event.currentTarget;
              video.currentTime = 0;
              video.play().catch(() => {});
            }}
            onPause={(event) => {
              const video = event.currentTarget;
              if (!document.hidden) {
                if (video.ended) {
                  video.currentTime = 0;
                }
                video.play().catch(() => setUseAnimatedFallback(true));
              }
            }}
            className="hero-bg-video pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : hero.videoUrl && useAnimatedFallback ? (
          <img
            src={HERO_ANIMATED_FALLBACK_URL}
            alt=""
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <ProductImage
            src={hero.imageUrl}
            alt={hero.imageAlt}
            priority
            className="hero-ambient-motion h-full w-full object-cover"
          />
        )}
      </div>

      {/* Vinheta sutil de topo e profundidade */}
      <div aria-hidden="true" className="hero-top-vignette pointer-events-none absolute inset-0 z-10" />

      {/* Iluminação cinematográfica vermelha subindo da base até o centro */}
      <div aria-hidden="true" className="hero-red-illumination pointer-events-none absolute inset-0 z-10" />

      {/* Espaçador superior sutil para equilibrar a composição vertical */}
      <div className="hidden sm:block" aria-hidden="true" />

      {/* Conteúdo editorial centralizado */}
      <div className="relative z-20 mx-auto my-auto flex w-full max-w-[1200px] flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <div className="flex w-full max-w-md flex-col items-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 28 32"
            fill="none"
            className="h-6 w-5 text-[#E7C273] sm:h-7 sm:w-6"
          >
            <path
              d="M14 2.5L14.9 4.4L17 4.7L15.4 6.1L15.8 8.2L14 7.2L12.2 8.2L12.6 6.1L11 4.7L13.1 4.4L14 2.5Z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M14 9.5L8.2 16.2H11.5L6.5 22.2H10.5L5.2 27.5H22.8L17.5 22.2H21.5L16.5 16.2H19.8L14 9.5Z"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path d="M14 27.5V30.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>

          <div className="mt-2 flex w-full items-center justify-center gap-3 sm:mt-2.5 sm:gap-4">
            <span className="h-px flex-1 max-w-[56px] bg-gradient-to-r from-transparent to-white/60 sm:max-w-[76px]" aria-hidden="true" />
            <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-white/95 whitespace-nowrap sm:text-xs">
              {hero.kicker}
            </p>
            <span className="h-px flex-1 max-w-[56px] bg-gradient-to-l from-transparent to-white/60 sm:max-w-[76px]" aria-hidden="true" />
          </div>
        </div>

        <h1
          id="hero-heading"
          className="editorial-serif-display mt-4 font-serif text-[clamp(1.95rem,7.8vw,2.55rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)] sm:mt-5 sm:text-[3.65rem] sm:leading-[1.04] lg:text-[4.65rem] lg:leading-[1.02]"
        >
          <span className="mt-[60px] block [font-family:Georgia] text-[33px]">{hero.titlePrefix}</span>
          <span className="block [font-family:Georgia] text-[35px]">{hero.titleMiddle}</span>
          <em className="mt-0.5 block [font-family:Georgia] text-[45px] font-medium italic leading-[1.04] tracking-[-0.005em] text-[#E7C273] sm:mt-1">
            {hero.titleAccent}
          </em>
        </h1>

        <p className="mt-4 max-w-[38ch] text-[14px] font-normal leading-[1.55] tracking-[0.015em] text-white/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)] min-[390px]:text-[15px] sm:mt-5 sm:max-w-none sm:text-base lg:text-[17px]">
          {hero.description}
        </p>

        <div className="mt-7 flex w-full max-w-[376px] flex-nowrap items-center justify-center gap-2.5 sm:mt-9 sm:max-w-none sm:gap-4">
          <a
            href="#catalogo"
            className="hero-btn-sheen group mt-[70px] mr-0 mb-0 ml-0 inline-flex min-h-[44px] flex-1 basis-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-[#C72B39] to-[#9B1C28] px-3 py-2.5 text-[12px] font-semibold text-white shadow-[0_8px_26px_rgba(140,14,24,0.52)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#D23241] hover:to-[#A81E2B] hover:shadow-[0_12px_30px_rgba(185,40,53,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[390px]:px-4 min-[390px]:text-[13px] sm:min-h-[48px] sm:flex-initial sm:basis-auto sm:gap-2 sm:px-7 sm:py-3 sm:text-sm"
          >
            <span>{hero.primaryCtaLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
          </a>

          <a
            href="#informacoes"
            className="hero-btn-sheen hero-btn-sheen-gold mt-[70px] inline-flex min-h-[44px] flex-1 basis-0 items-center justify-center whitespace-nowrap rounded-full border border-white/80 bg-black/35 px-3 py-2.5 text-[12px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E7C273] hover:bg-white/15 hover:text-[#FFF5DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C273] min-[390px]:px-4 min-[390px]:text-[13px] sm:min-h-[48px] sm:flex-initial sm:basis-auto sm:px-7 sm:py-3 sm:text-sm"
          >
            {hero.secondaryCtaLabel}
          </a>
        </div>
      </div>

      {/* Indicador minimalista de rolagem na base */}
      <div className="relative z-20 mt-6 flex flex-col items-center sm:mt-8">
        <a
          href="#favoritos"
          aria-label="Descer para os queridinhos do Natal"
          className="group flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span className="inline-flex h-10 w-7 items-center justify-center rounded-full border border-white/75 text-white transition-colors duration-150 group-hover:border-white group-hover:bg-white/15">
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="h-6 w-px bg-white/45 sm:h-8" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
