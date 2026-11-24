import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PillButtonProps {
  to?: string;
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'white' | 'orange' | 'dark' | 'red';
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
      btn: 'bg-white text-neutral-900 hover:bg-neutral-100 shadow-md hover:shadow-lg',
      circle: 'bg-red-600 text-white',
    },
    red: {
      btn: 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/30',
      circle: 'bg-white text-red-600',
    },
    orange: {
      btn: 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/25',
      circle: 'bg-white text-orange-600',
    },
    dark: {
      btn: 'bg-[#121215] text-neutral-100 border border-neutral-800 hover:border-neutral-700',
      circle: 'bg-red-600 text-white',
    },
  }[variant];

  const content = (
    <motion.span
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 450, damping: 25 }}
      className={`inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-tight transition-all duration-200 group ${styles.btn} ${className}`}
    >
      <span>{children}</span>
      <motion.span
        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${styles.circle}`}
      >
        <ArrowRight className="w-3.5 h-3.5" />
      </motion.span>
    </motion.span>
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
