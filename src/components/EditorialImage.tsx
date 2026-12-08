import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'object-center',
  loading = 'lazy',
  fallbackTitle = 'RASM · Lahore',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#292219] via-[#1E1913] to-[#181510] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-serif text-lg tracking-wide text-[#E5CFAF]">{fallbackTitle}</span>
        <span className="mt-1 text-xs tracking-[0.2em] uppercase text-[#A68B5B]">
          Curated Event Styling
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${objectPosition} ${className}`}
    />
  );
};
