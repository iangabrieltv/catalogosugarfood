import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const { totalItems, openCart, lastAddedAt } = useCart();
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    if (lastAddedAt === 0) return;
    setIsPulsing(true);
    const timer = window.setTimeout(() => setIsPulsing(false), 450);
    return () => window.clearTimeout(timer);
  }, [lastAddedAt]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/60 backdrop-blur-xs">
      <div className="mx-auto flex h-[60px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:h-[68px] sm:px-6 lg:px-8">
        <a
          href="#topo"
          aria-label="Sugar Food — Doces Gourmet, ir para o início"
          className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <BrandLogo variant="light" orientation="horizontal" size="sm" />
        </a>

        <button
          type="button"
          onClick={openCart}
          aria-label={
            totalItems > 0
              ? `Abrir carrinho de compras (${totalItems} ${totalItems === 1 ? 'item' : 'itens'})`
              : 'Abrir carrinho de compras'
          }
          className={`group relative inline-flex min-h-[38px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B92835] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(185,40,53,0.35)] transition-all duration-200 hover:bg-[#9E1F2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[40px] sm:px-5 sm:text-[13px] ${
            isPulsing ? 'scale-105 ring-2 ring-[#E7C273]/80' : 'scale-100'
          }`}
        >
          <ShoppingBag
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-white transition-transform duration-150 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
          <span>Carrinho</span>
          <span
            aria-hidden="true"
            className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums transition-transform duration-200 ${
              totalItems > 0
                ? 'bg-white text-[#B92835]'
                : 'bg-white/20 text-white'
            } ${isPulsing ? 'scale-110' : 'scale-100'}`}
          >
            {totalItems}
          </span>
        </button>
      </div>
    </header>
  );
}
