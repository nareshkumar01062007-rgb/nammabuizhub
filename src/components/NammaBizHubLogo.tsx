import React from 'react';

interface LogoProps {
  size?: number | string;
  className?: string;
  variant?: 'full' | 'icon' | 'badge';
  showSubtitle?: boolean;
}

export const NammaBizHubLogo: React.FC<LogoProps> = ({
  size = 48,
  className = '',
  variant = 'icon',
}) => {
  const dimension = typeof size === 'number' ? `${size}px` : size;

  // Variant: 'full' badge renders the complete high-fidelity official logo
  if (variant === 'full' || variant === 'badge') {
    return (
      <div
        className={`relative inline-flex items-center justify-center select-none ${className}`}
        style={{ width: dimension, height: dimension }}
      >
        <img
          src="/logo.svg"
          alt="Namma Biz Hub Official Logo"
          className="w-full h-full object-contain rounded-full shadow-md"
          referrerPolicy="no-referrer"
          loading="eager"
        />
      </div>
    );
  }

  // Variant: 'icon' is an ultra-crisp scalable vector emblem optimized for navbars, buttons & headers
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: dimension, height: dimension }}
    >
      <img
        src="/logo.svg"
        alt="Namma Biz Hub Logo"
        className="w-full h-full object-contain rounded-full"
        referrerPolicy="no-referrer"
        loading="eager"
      />
    </div>
  );
};
