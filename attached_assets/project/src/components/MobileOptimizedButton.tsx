import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';
import { trackButtonClick } from '../lib/supabase';

interface MobileOptimizedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  className?: string;
  trackingName?: string;
  trackingSection?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}

export const MobileOptimizedButton: React.FC<MobileOptimizedButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  trackingName,
  trackingSection,
  fullWidth = false,
  disabled = false
}) => {
  const handleClick = () => {
    if (disabled) return;
    
    if (trackingName && trackingSection) {
      trackButtonClick(trackingName, trackingSection);
    }
    
    if (onClick) {
      onClick();
    }
  };

  const baseClasses = `
    inline-flex items-center justify-center font-semibold rounded-xl
    transition-all duration-300 transform active:scale-95
    focus:outline-none focus:ring-4 focus:ring-opacity-50
    disabled:opacity-50 disabled:cursor-not-allowed
    ${fullWidth ? 'w-full' : ''}
  `;

  const variantClasses = {
    primary: `
      bg-gradient-to-r from-purple-600 to-blue-600 text-white
      hover:shadow-xl hover:-translate-y-1 hover:scale-105
      focus:ring-purple-500 active:from-purple-700 active:to-blue-700
    `,
    secondary: `
      bg-white text-purple-600 border-2 border-purple-600
      hover:bg-purple-50 hover:shadow-lg hover:-translate-y-0.5
      focus:ring-purple-500 active:bg-purple-100
    `,
    outline: `
      bg-transparent text-gray-600 border-2 border-gray-300
      hover:border-purple-600 hover:text-purple-600 hover:shadow-md
      focus:ring-gray-500 active:bg-gray-50
    `
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm min-h-[40px]',
    md: 'px-6 py-3 text-base min-h-[48px]',
    lg: 'px-8 py-4 text-lg min-h-[56px]'
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      style={{
        WebkitTapHighlightColor: 'transparent',
        touchAction: 'manipulation'
      }}
    >
      {Icon && <Icon className="w-5 h-5 mr-2 flex-shrink-0" />}
      <span className="truncate">{children}</span>
    </button>
  );
};