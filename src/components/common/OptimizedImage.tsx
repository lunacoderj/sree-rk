import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectRatio?: string;
  eager?: boolean;
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectRatio,
  eager = false,
  objectPosition = 'center',
  objectFit = 'cover',
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`opt-img-wrap ${loaded ? 'has-loaded' : ''} ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchPriority={eager ? 'high' : undefined}
        onLoad={() => setLoaded(true)}
        className={`opt-img ${loaded ? 'is-loaded' : 'is-loading'} ${imgClassName}`}
        style={{ objectPosition, objectFit }}
      />
    </div>
  );
}
