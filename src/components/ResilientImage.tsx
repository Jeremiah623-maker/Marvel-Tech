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

  const isUnsplash = src.includes('images.unsplash.com');
  const srcSet = isUnsplash
    ? [480, 768, 1080, 1440].map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ')
    : undefined;
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={isUnsplash ? '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 720px' : undefined}
      alt={alt}
      width={1376}
      height={768}
      referrerPolicy="no-referrer"
      fetchPriority={priority ? 'high' : 'auto'}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
