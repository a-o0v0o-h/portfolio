import { type ReactNode } from 'react';

import { cn } from '@/lib/cn';

type Props = {
  children: ReactNode;
  className?: string;
};

export const GlassCard = ({ children, className }: Props) => {
  return (
    <div
      className={cn(
        'rounded-card border border-glass-line bg-glass shadow-glass backdrop-blur-glass backdrop-saturate-160 not-supports-[backdrop-filter:blur(0)]:bg-card',
        className,
      )}
    >
      {children}
    </div>
  );
};
