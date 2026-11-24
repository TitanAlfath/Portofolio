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
    <div className={`space-y-1.5 mb-8 ${align === 'center' ? 'text-center mx-auto' : 'text-left'} ${className}`}>
      {kicker && (
        <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium block">
          {kicker}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
