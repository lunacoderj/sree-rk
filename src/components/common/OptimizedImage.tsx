import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectRatio?: string;
  eager?: boolean;
  dark?: boolean;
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
  dark = false,
  objectPosition = 'center',
  objectFit = 'cover',
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`opt-img-wrap ${dark ? 'is-dark' : ''} ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!loaded && <span className="opt-img-skeleton" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        className={`opt-img ${loaded ? 'is-loaded' : 'is-loading'} ${imgClassName}`}
        style={{ objectPosition, objectFit }}
      />
    </div>
  );
}
