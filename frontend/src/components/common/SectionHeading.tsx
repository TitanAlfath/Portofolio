import React from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  align = 'left',
  className = '',
}) => {
  return (
    <div className={`space-y-3 mb-10 ${align === 'center' ? 'text-center mx-auto' : 'text-left'} ${className}`}>
      {kicker && (
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-orange-500 block">
          {kicker}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
