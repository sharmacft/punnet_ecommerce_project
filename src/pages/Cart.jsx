import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { money } from '../data/products';

export default function Cart() {
  const { cart, update, total } = useShop();

  return (
    <section className="section">
      <h1 className="mb-8 text-5xl sm:text-6xl">Your bag</h1>
      {!cart.length ? (
        <div className="rounded-3xl bg-sage p-6 sm:p-9">
          <ShoppingBag size={28} className="mb-4 text-plum" aria-hidden="true" />
          <p className="mb-5">Your bag is empty.</p>
          <Link className="btn" to="/shop">Continue shopping</Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10">
          <ul className="editorial-card divide-y divide-plum/10 px-3 sm:px-6">
            {cart.map(product => (
              <li key={product.id} className="flex items-start gap-3 py-5 sm:items-center sm:gap-5">
                <img className="aspect-square w-14 shrink-0 rounded-xl object-cover sm:w-24" src={product.image} alt="" />
                <div className="min-w-0 flex-1">
                  <Link className="font-semibold hover:underline" to={'/product/' + product.id}>{product.name}</Link>
                  <p className="mt-1 text-sm text-plum">{money(product.price)}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2">
                    <button type="button" className="icon-button h-9 w-9 border border-plum/15" aria-label="Decrease quantity" onClick={() => update(product.id, product.qty - 1)}><Minus size={15} /></button>
                    <span>{product.qty}</span>
                    <button type="button" className="icon-button h-9 w-9 border border-plum/15" aria-label="Increase quantity" onClick={() => update(product.id, product.qty + 1)}><Plus size={15} /></button>
                    <button type="button" className="min-h-9 text-sm underline underline-offset-2" onClick={() => update(product.id, 0)}>Remove</button>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-semibold sm:text-base">{money(product.price * product.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="h-fit rounded-3xl bg-sage p-6">
            <h2 className="mb-5 text-3xl">Order summary</h2>
            <p className="mb-6 flex justify-between gap-3">Subtotal <b>{money(total)}</b></p>
            <Link to="/checkout" className="btn w-full">Checkout</Link>
          </div>
        </div>
      )}
    </section>
  );
}
