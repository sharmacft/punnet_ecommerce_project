import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { money } from '../data/products';

const fields = [
  { key: 'name', label: 'Full name', autoComplete: 'name' },
  { key: 'email', label: 'Email', autoComplete: 'email' },
  { key: 'address', label: 'Street address', autoComplete: 'street-address' },
  { key: 'city', label: 'City', autoComplete: 'address-level2' },
  { key: 'postalCode', label: 'Postal code', autoComplete: 'postal-code' },
];

export default function Checkout() {
  const { cart, total, placeDemoOrder } = useShop();
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  if (done || !cart.length) {
    return (
      <section className="section">
        <div className="rounded-3xl bg-sage p-6 sm:p-10">
          <h1 className="text-4xl sm:text-5xl">{done ? 'Demo order complete' : 'Your bag is empty'}</h1>
          {done && <p className="mt-4">Your checkout was completed in demo mode. <Link to="/account/orders" className="underline">View order history</Link>.</p>}
          <Link to="/shop" className="btn mt-5">Continue shopping</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <h1 className="mb-8 text-5xl sm:text-6xl">Checkout</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
        <form className="editorial-card grid gap-4 p-5 sm:p-8" noValidate onSubmit={handleSubmit(() => { placeDemoOrder(); setDone(true); })}>
          <h2 className="text-3xl">Contact and address</h2>
          {fields.map(({ key, label, autoComplete }) => (
            <label className="field" key={key}>{label}
              <input type={key === 'email' ? 'email' : 'text'} autoComplete={autoComplete} aria-invalid={Boolean(errors[key])}
                {...register(key, { required: 'Required', ...(key === 'email' ? { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' } } : {}) })} />
              {errors[key] && <span className="text-red-700">{errors[key].message}</span>}
            </label>
          ))}
          <button className="btn mt-2 justify-self-start">Place demo order</button>
        </form>
        <div className="h-fit rounded-3xl bg-sage p-6 sm:p-8">
          <h2 className="mb-5 text-3xl">Order summary</h2>
          {cart.map(product => <p key={product.id} className="flex justify-between gap-4 py-2">{product.name} × {product.qty}<span className="shrink-0">{money(product.price * product.qty)}</span></p>)}
          <p className="mt-4 flex justify-between border-t border-plum/20 pt-4 font-semibold">Total <span>{money(total)}</span></p>
          <p className="mt-4 text-sm">Demonstration checkout. Payment and shipping are unavailable.</p>
        </div>
      </div>
    </section>
  );
}

