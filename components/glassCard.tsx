import { type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
};

export const GlassCard = ({ children, className = '' }: Props) => {
  return (
    <div
      className={`rounded-card border border-glass-line bg-glass shadow-glass backdrop-blur-glass backdrop-saturate-160 not-supports-[backdrop-filter:blur(0)]:bg-card ${className}`}
    >
      {children}
    </div>
  );
};
