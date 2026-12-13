import React, { useState } from 'react';

interface StarProps {
  className?: string;
  size?: number;
}

export function FourPointStar({ className = '', size = 14 }: StarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1C12.8 7.6 16.4 11.2 23 12C16.4 12.8 12.8 16.4 12 23C11.2 16.4 7.6 12.8 1 12C7.6 11.2 11.2 7.6 12 1Z" />
    </svg>
  );
}

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[3/4]',
  fallbackLabel = 'Alina Moreau Editorial',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#D5C8BD]/45 ${aspectClassName} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3D2D2] via-[#D5C8BD] to-[#B8A69B] p-6 text-center text-[#302722]">
          <FourPointStar size={20} className="mb-3 text-[#493B35]/70" />
          <p className="font-script text-3xl text-[#493B35]">Alina Moreau</p>
          <p className="mt-1 text-xs tracking-[0.16em] uppercase text-[#493B35]/80">
            {fallbackLabel}
          </p>
        </div>
      )}
    </div>
  );
}

interface EditorialButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'outline' | 'solid' | 'light-outline';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function EditorialPillButton({
  children,
  onClick,
  href,
  variant = 'outline',
  className = '',
  type = 'button',
  disabled = false,
}: EditorialButtonProps) {
  const baseStyles =
    'group inline-flex max-w-full items-center justify-between gap-2.5 sm:gap-4 rounded-full px-4 py-2.5 sm:px-6 sm:py-3 text-[11px] sm:text-xs font-medium tracking-[0.09em] sm:tracking-[0.14em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493B35] disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]';

  const variants = {
    outline:
      'border border-[#493B35] bg-transparent text-[#302722] hover:bg-[#493B35] hover:text-[#FFFDFC]',
    solid:
      'border border-[#493B35] bg-[#493B35] text-[#FFFDFC] hover:bg-[#302722] hover:border-[#302722]',
    'light-outline':
      'border border-[#FFFDFC]/80 bg-transparent text-[#FFFDFC] hover:bg-[#FFFDFC] hover:text-[#302722]',
  };

  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="flex items-center gap-1.5 sm:gap-2 transition-transform duration-200 group-hover:translate-x-0.5"
      >
        <span className="h-px w-3 sm:w-5 bg-current opacity-65 transition-all duration-200 group-hover:w-5 sm:group-hover:w-7" />
        <FourPointStar size={11} />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${baseStyles} ${variants[variant]} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {content}
    </button>
  );
}
