import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ResilientImage({ src, alt, className = '', priority = false }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#171717] to-[#0B0B0B] border border-[#C6A15B]/20 p-8 text-center ${className}`}
      >
        <div className="h-px w-10 bg-[#C6A15B]/60 mb-4" aria-hidden="true" />
        <span className="font-serif text-sm tracking-wide text-[#F5F1E8] max-w-[28ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={1376}
      height={768}
      referrerPolicy="no-referrer"
      fetchPriority={priority ? 'high' : 'auto'}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
