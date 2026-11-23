import { useState, useEffect } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ResilientImage({ src, alt, title, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 px-6 text-center select-none ${className}`}
        style={{
          background:
            'linear-gradient(135deg, var(--bw-surface) 0%, var(--bw-surface-alt) 100%)',
          color: 'var(--bw-text-muted)',
        }}
      >
        <ImageOff className="w-6 h-6 opacity-50" />
        <span className="text-xs font-medium tracking-tight opacity-80">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
