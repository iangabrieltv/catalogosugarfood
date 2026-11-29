import { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  eager?: boolean;
}

export function ProductImage({
  src,
  alt,
  className = '',
  priority = false,
  eager = false,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-stone-100 text-stone-500 p-4 text-center ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="none"
          className="w-7 h-7 text-[#236442]/60 mb-2"
        >
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.25" />
          <path
            d="M11 18.5C12.5 14 19.5 14 21 18.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="16" cy="12.5" r="1.5" fill="#B92835" />
        </svg>
        <span className="text-xs font-medium text-stone-600 line-clamp-2 max-w-[18ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority || eager ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
