import { useState } from 'react';
import ProductImage from './ProductImage';

const views = ['Front view', 'Angled view', 'Styled view'];

export default function ProductGallery({ product }) {
  const [selected, setSelected] = useState(0);

  return (
    <section aria-label="Product photos" className="min-w-0">
      <ProductImage key={product.images[selected]} className="overflow-hidden rounded-3xl" src={product.images[selected]} alt={product.name + ' — ' + views[selected]} />
      <div className="mt-3 grid max-w-xs grid-cols-3 gap-3">
        {product.images.map((image, index) => (
          <button key={image} type="button" aria-label={views[index]} aria-pressed={selected === index}
            className={'overflow-hidden rounded-xl border-2 ' + (selected === index ? 'border-plum' : 'border-transparent hover:border-plum/40')}
            onClick={() => setSelected(index)}>
            <img className="aspect-square w-full object-cover" src={image} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    </section>
  );
}


