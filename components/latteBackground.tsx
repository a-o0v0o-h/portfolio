const blobs = [
  'h-56 w-64 sm:h-90 sm:w-105 -left-20 top-1/8 bg-blob-1 animate-drift-1',
  'h-72 w-64 sm:h-115 sm:w-100 -right-30 top-1/3 bg-blob-2 animate-drift-2',
  'h-60 w-68 sm:h-95 sm:w-110 left-1/12 -bottom-20 bg-blob-3 animate-drift-3',
  'h-60 w-52 sm:h-100 sm:w-85 -right-15 -bottom-10 bg-blob-4 animate-drift-4',
];

export const LatteBackground = () => {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      {blobs.map((blob) => (
        <div
          key={blob}
          className={`absolute rounded-blob blur-blob will-change-transform motion-reduce:animate-none ${blob}`}
        />
      ))}
    </div>
  );
};
