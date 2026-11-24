import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'outline';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const variantStyles = {
    default: 'bg-neutral-900 border border-neutral-800 text-neutral-300',
    accent: 'bg-orange-500/10 border border-orange-500/30 text-orange-400',
    success: 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400',
    warning: 'bg-amber-500/10 border border-amber-500/30 text-amber-400',
    outline: 'border border-neutral-800 text-neutral-400',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
