import { BrandLogo } from './BrandLogo';

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:h-[68px] sm:px-6 lg:px-8">
        <a
          href="#topo"
          aria-label="Sugar Food — Doces Gourmet, ir para o início"
          className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <BrandLogo variant="light" orientation="horizontal" size="sm" />
        </a>

        <a
          href="#catalogo"
          className="group inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#B92835] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(185,40,53,0.35)] transition-colors duration-150 hover:bg-[#9E1F2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[40px] sm:gap-2 sm:px-5 sm:text-[13px]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 28 32"
            fill="none"
            className="h-4 w-4 shrink-0 text-white"
          >
            <path
              d="M14 2.5L14.9 4.4L17 4.7L15.4 6.1L15.8 8.2L14 7.2L12.2 8.2L12.6 6.1L11 4.7L13.1 4.4L14 2.5Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M14 9.5L8.2 16.2H11.5L6.5 22.2H10.5L5.2 27.5H22.8L17.5 22.2H21.5L16.5 16.2H19.8L14 9.5Z"
              stroke="currentColor"
              strokeWidth="1.85"
              strokeLinejoin="round"
            />
            <path
              d="M14 27.5V30.2"
              stroke="currentColor"
              strokeWidth="1.85"
              strokeLinecap="round"
            />
          </svg>
          <span>Fazer pedido</span>
        </a>
      </div>
    </header>
  );
}
