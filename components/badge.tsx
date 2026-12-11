import { type ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

export const Badge = ({ children }: Props) => {
  return (
    <span className="inline-flex h-7 items-center rounded-full border border-glass-line bg-accent/90 px-3 text-small whitespace-nowrap text-text">
      {children}
    </span>
  );
};
