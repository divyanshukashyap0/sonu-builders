import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light' | 'mark' | 'full';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
}

/**
 * Official Styled Spaces brand logo and interlocking gold SS monogram.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  if (variant === 'full') {
    const fullHeights = {
      sm: 'h-12',
      md: 'h-16',
      lg: 'h-24',
      xl: 'h-36',
    }[size];
    return (
      <img
        src="/logo.png"
        alt="Styled Spaces — Interior Design"
        className={`${fullHeights} w-auto object-contain select-none ${className}`}
      />
    );
  }

  if (variant === 'mark') {
    const markHeights = {
      sm: 'h-8',
      md: 'h-10',
      lg: 'h-12',
      xl: 'h-16',
    }[size];
    return (
      <img
        src="/logo-mark.png"
        alt="Styled Spaces"
        className={`${markHeights} w-auto object-contain select-none ${className}`}
      />
    );
  }

  const isLight = variant === 'light';
  const primaryColor = isLight ? '#FAF8F5' : '#171717';
  const mutedColor = isLight ? 'rgba(250, 248, 245, 0.72)' : '#6B665E';

  const dimensions = {
    sm: { icon: 'h-8', title: 'text-base', sub: 'text-[7.5px]', gap: 'gap-2.5' },
    md: { icon: 'h-10', title: 'text-lg sm:text-xl', sub: 'text-[8px]', gap: 'gap-3' },
    lg: { icon: 'h-12', title: 'text-2xl', sub: 'text-[9px]', gap: 'gap-3.5' },
    xl: { icon: 'h-16', title: 'text-3xl sm:text-4xl', sub: 'text-[10px]', gap: 'gap-4' },
  }[size];

  return (
    <span className={`inline-flex items-center ${dimensions.gap} select-none ${className}`}>
      <img
        src="/logo-mark.png"
        alt="Styled Spaces Monogram"
        className={`${dimensions.icon} w-auto object-contain shrink-0`}
      />
      <span className="flex flex-col leading-none text-left">
        <span
          className={`${dimensions.title} font-semibold tracking-[0.16em] uppercase`}
          style={{
            fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
            color: primaryColor,
          }}
        >
          Styled Spaces
        </span>
        {showTagline && (
          <span
            className={`${dimensions.sub} font-semibold tracking-[0.28em] uppercase mt-1`}
            style={{
              fontFamily: "'Inter', sans-serif",
              color: mutedColor,
            }}
          >
            Interior Design
          </span>
        )}
      </span>
    </span>
  );
};

export default BrandLogo;
