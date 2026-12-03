import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { money } from '../../data/products';
import ProductGallery from './ProductGallery';

export default function ProductQuickView({ product, onClose }) {
  const dialog = useRef(null);
  const { add, cart } = useShop();
  const quantity = cart.find(item => item.id === product.id)?.qty ?? 0;

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} aria-label={product.name + ' quick view'} className="quick-view"
      onClose={event => { if (!event.currentTarget.open) onClose(); }} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div className="relative grid gap-5 p-4 pt-14 sm:grid-cols-2 sm:p-7 sm:pt-14">
        <button className="icon-button absolute right-2 top-2" type="button" aria-label="Close quick view" autoFocus onClick={() => dialog.current.close()}><X size={22} /></button>
        <ProductGallery product={product} />
        <div className="min-w-0 space-y-4 self-center">
          <p className="eyebrow">{product.category}</p>
          <h2 className="text-3xl sm:text-4xl">{product.name}</h2>
          <p className="text-xl font-semibold">{money(product.price)}</p>
          <p>{product.description}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn" onClick={() => add(product)}>Add to bag</button>
            <Link className="outline-btn" to={'/product/' + product.id}>Product details</Link>
          </div>
          {quantity > 0 && <p role="status" className="text-sm text-plum">{quantity} in your bag</p>}
        </div>
      </div>
    </dialog>
  );
}

