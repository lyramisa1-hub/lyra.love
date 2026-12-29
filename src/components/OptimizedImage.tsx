import React from 'react';

export type ImageVariant = 'hero' | 'landscape' | 'portrait' | 'detail' | 'card';

interface VariantConfig {
  defaultWidth: number;
  widths: number[];
  sizes: string;
}

const VARIANT_CONFIG: Record<ImageVariant, VariantConfig> = {
  hero: {
    defaultWidth: 1440,
    widths: [640, 1024, 1440],
    sizes: '(max-width: 1440px) 100vw, 1440px',
  },
  landscape: {
    defaultWidth: 960,
    widths: [540, 960],
    sizes: '(max-width: 600px) 95vw, 540px',
  },
  portrait: {
    defaultWidth: 660,
    widths: [360, 660],
    sizes: '(max-width: 400px) 90vw, 330px',
  },
  detail: {
    defaultWidth: 800,
    widths: [440, 800],
    sizes: '(max-width: 480px) 92vw, 400px',
  },
  card: {
    defaultWidth: 600,
    widths: [360, 600],
    sizes: '(max-width: 640px) 90vw, 320px',
  },
};

export function optimizeAmebaUrl(url: string, width: number): string {
  if (!url.includes('cdn.amebaowndme.com')) {
    return url;
  }
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}width=${width}`;
}

interface OptimizedImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  variant?: ImageVariant;
  priority?: boolean;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  variant = 'landscape',
  priority = false,
  className = '',
  ...rest
}) => {
  const config = VARIANT_CONFIG[variant];
  const isAmeba = src.includes('cdn.amebaowndme.com');

  const optimizedSrc = isAmeba ? optimizeAmebaUrl(src, config.defaultWidth) : src;
  const srcSet = isAmeba
    ? config.widths.map((w) => `${optimizeAmebaUrl(src, w)} ${w}w`).join(', ')
    : undefined;

  return (
    <img
      src={optimizedSrc}
      srcSet={srcSet}
      sizes={isAmeba ? config.sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      className={className}
      {...rest}
    />
  );
};
