import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface PillButtonProps {
  to?: string;
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'white' | 'orange' | 'dark';
  className?: string;
}

export const PillButton: React.FC<PillButtonProps> = ({
  to,
  href,
  onClick,
  children,
  variant = 'white',
  className = '',
}) => {
  const styles = {
    white: {
      btn: 'bg-white text-neutral-900 hover:bg-neutral-100',
      circle: 'bg-orange-500 text-white',
    },
    orange: {
      btn: 'bg-orange-500 text-white hover:bg-orange-600',
      circle: 'bg-white text-orange-600',
    },
    dark: {
      btn: 'bg-neutral-900 text-neutral-100 border border-neutral-800 hover:bg-neutral-800',
      circle: 'bg-orange-500 text-white',
    },
  }[variant];

  const content = (
    <span
      className={`inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-tight transition-all duration-200 group shadow-sm ${styles.btn} ${className}`}
    >
      <span>{children}</span>
      <span
        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${styles.circle}`}
      >
        <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </span>
  );

  if (to) {
    return <Link to={to} className="inline-block">{content}</Link>;
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className="inline-block">
      {content}
    </button>
  );
};
