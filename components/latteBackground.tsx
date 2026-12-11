import { cn } from '@/lib/cn';

const blobs = [
  'h-64 w-80 sm:h-110 sm:w-130 -left-15 top-1/16 bg-foam animate-drift-1',
  'h-72 w-60 sm:h-115 sm:w-95 -right-30 top-1/4 bg-coffee animate-drift-2',
  'h-64 w-76 sm:h-100 sm:w-120 left-1/16 top-3/5 bg-foam-soft animate-drift-3',
  'h-64 w-56 sm:h-105 sm:w-90 -right-10 bottom-1/20 bg-coffee-soft animate-drift-4',
  'h-40 w-48 sm:h-65 sm:w-75 -left-20 -bottom-10 bg-espresso animate-drift-5',
];

export const LatteBackground = () => {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-latte">
      {blobs.map((blob) => (
        <div
          key={blob}
          className={cn(
            'absolute rounded-blob blur-blob will-change-transform motion-reduce:animate-none',
            blob,
          )}
        />
      ))}
    </div>
  );
};
