import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { money } from '../../data/products';

import ProductImage from './ProductImage';
import ProductQuickView from './ProductQuickView';

export default function ProductCard({ product }) {
  const { add, cart, toggle, wishlist } = useShop();
  const [quickView, setQuickView] = useState(false);
  const badge = product.badge || (product.newArrival ? "New arrival" : "");
  const saved = wishlist.includes(product.id);
  const quantity = cart.find(item => item.id === product.id)?.qty ?? 0;
  const path = '/product/' + product.id;

  return (
    <article className="editorial-card relative flex min-w-0 flex-col p-2 sm:p-3">
      <Link className="image-link" to={path} aria-label={product.name}>
        <ProductImage src={product.image} alt="" lazy />
      </Link>
      {badge && <span className="absolute left-2 top-2 max-w-[calc(100%-3.3rem)] rounded-full bg-cream px-2 py-1 text-center text-xs font-semibold sm:left-3 sm:top-3">{badge}</span>}
      <button type="button" aria-label={'Save ' + product.name} aria-pressed={saved} className="wishlist-toggle icon-button absolute right-2 top-2 bg-white text-plum shadow-sm sm:right-3 sm:top-3" onClick={() => toggle(product.id)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
      <div className="flex flex-1 flex-col gap-1 px-1 pb-1 pt-3 sm:px-2">
        <p className="text-xs font-semibold text-plum">{product.category}</p>
        <Link className="font-semibold leading-snug hover:underline" to={path}>{product.name}</Link>
        <p className="mb-3 mt-auto pt-2 font-semibold">{money(product.price)}</p>
        <button type="button" className="outline-btn w-full gap-2 px-1" onClick={() => add(product)}>
          {quantity > 0 ? <Check size={15} aria-hidden="true" /> : <ShoppingBag size={15} aria-hidden="true" />} Add to bag
        </button>
        <button type="button" className="min-h-11 text-sm font-medium text-plum underline-offset-4 hover:underline" aria-haspopup="dialog" onClick={() => setQuickView(true)}>Quick view</button>
        <p role="status" className="min-h-4 text-center text-xs font-medium text-plum">{quantity > 0 ? quantity + " in your bag" : ""}</p>
      </div>
      {quickView && <ProductQuickView product={product} onClose={() => setQuickView(false)} />}
    </article>
  );
}


