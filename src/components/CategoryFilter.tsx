import { CategoryId, CategoryOption } from '../types/catalog';

interface CategoryFilterProps {
  categories: CategoryOption[];
  activeCategory: CategoryId;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Categorias do catálogo"
      className="no-scrollbar -mx-4 flex items-center gap-2.5 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-3 sm:px-0"
    >
      {categories.map((category) => {
        const isActive = category.id === activeCategory;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category.id)}
            className={`inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-5 py-2 text-xs font-medium tracking-[0.02em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4B31] sm:min-h-[42px] sm:px-6 sm:text-[13px] ${
              isActive
                ? 'border-[#1A4B31] bg-[#1A4B31] text-white shadow-[0_6px_16px_rgba(26,75,49,0.22)]'
                : 'border-[#1A4B31]/30 bg-white text-[#112419] hover:border-[#1A4B31] hover:text-[#1A4B31]'
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
