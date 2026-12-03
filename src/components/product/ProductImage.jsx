import { useState } from 'react';

export default function ProductImage({ src, alt, lazy = false, className = '' }) {
  const [status, setStatus] = useState('loading');

  return (
    <span className={'product-image ' + className} data-image-status={status}>
      <img src={src} alt={alt} loading={lazy ? 'lazy' : undefined} decoding="async"
        className="aspect-square w-full object-cover" onLoad={() => setStatus('ready')} onError={() => setStatus('unavailable')} />
      {status === 'unavailable' && <span className="absolute inset-0 grid place-items-center bg-cream text-sm">Image unavailable</span>}
    </span>
  );
}
