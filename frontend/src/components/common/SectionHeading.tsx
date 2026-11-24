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
    <div className={`space-y-2 mb-8 md:mb-12 ${align === 'center' ? 'text-center mx-auto' : 'text-left'} ${className}`}>
      {kicker && (
        <div className={`flex items-center gap-2 ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
          <span className="w-2 h-0.5 bg-sky-500 inline-block" />
          <span className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold">
            {kicker}
          </span>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
