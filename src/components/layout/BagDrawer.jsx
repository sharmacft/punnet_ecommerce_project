import { Link } from 'react-router-dom';
import { ShoppingBag, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { money } from '../../data/products';

export default function BagDrawer({ dialogRef }) {
  const { cart, total, update } = useShop();
  const close = () => dialogRef.current.close();

  return (
    <dialog ref={dialogRef} className="bag-drawer" aria-labelledby="bag-title"
      onClick={event => { if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) close(); }}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-plum/15 px-5 py-4 sm:px-7">
          <h2 id="bag-title" className="text-3xl">Your bag</h2>
          <button className="icon-button" type="button" aria-label="Close bag" autoFocus onClick={close}><X size={22} /></button>
        </div>
        {cart.length ? (
          <>
            <ul className="min-h-0 flex-1 divide-y divide-plum/10 overflow-y-auto px-5 sm:px-7">
              {cart.map(item => (
                <li className="grid grid-cols-[3.75rem_minmax(0,1fr)_auto] items-start gap-3 py-4" key={item.id}>
                  <img className="aspect-square w-full rounded-xl object-cover" src={item.image} alt="" loading="lazy" />
                  <div className="min-w-0">
                    <Link className="break-words font-semibold hover:underline" to={'/product/' + item.id} onClick={close}>{item.name}</Link>
                    <p className="text-sm text-plum">Qty {item.qty}</p>
                    <button className="min-h-11 text-sm underline underline-offset-2" type="button" onClick={() => update(item.id, 0)}>Remove</button>
                  </div>
                  <span className="text-sm font-semibold">{money(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="grid gap-3 border-t border-plum/15 bg-cream px-5 py-5 sm:px-7">
              <p className="flex justify-between gap-3 font-semibold">Subtotal <span>{money(total)}</span></p>
              <Link className="btn" to="/checkout" onClick={close}>Checkout</Link>
              <Link className="outline-btn" to="/cart" onClick={close}>View bag and edit quantities</Link>
            </div>
          </>
        ) : (
          <div className="m-5 rounded-3xl bg-sage p-6 sm:m-7">
            <ShoppingBag className="mb-4 text-plum" size={28} aria-hidden="true" />
            <p className="mb-4">Your bag is empty.</p>
            <Link className="btn" to="/shop" onClick={close}>Browse baby care</Link>
          </div>
        )}
      </div>
    </dialog>
  );
}
