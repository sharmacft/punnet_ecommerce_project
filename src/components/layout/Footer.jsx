import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { Sprout } from 'lucide-react';

export default function Footer() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [done, setDone] = useState(false);

  return (
    <footer className="bg-plum text-white">
      <div className="section grid gap-9 py-12 md:grid-cols-[1fr_.7fr_1.2fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 font-display text-3xl tracking-tight"><Sprout size={25} strokeWidth={1.5} aria-hidden="true" /> kind &amp; co.</Link>
          <p className="mt-4 max-w-xs text-white/80">Diapers, wipes and everyday essentials for little ones.</p>
        </div>
        <nav aria-label="Footer navigation" className="grid content-start gap-2.5 text-sm">
          <h2 className="mb-1 text-2xl">Explore</h2>
          <Link className="hover:underline" to="/shop">Shop all</Link>
          <Link className="hover:underline" to="/about">Our story</Link>
          <Link className="hover:underline" to="/blog">Journal</Link>
          <Link className="hover:underline" to="/contact">Contact us</Link>
          <Link className="hover:underline" to="/account/orders">Order history</Link>
        </nav>
        <form onSubmit={handleSubmit(() => setDone(true))} noValidate>
          <h2 className="mb-3 text-2xl">Stay in the loop</h2>
          <div className="flex gap-2">
            <input type="email" autoComplete="email" placeholder="Email address" aria-label="Email address" className="w-0 flex-1 text-ink" {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })} />
            <button className="btn bg-cream text-ink hover:bg-sage">Join</button>
          </div>
          {errors.email && <p role="alert" className="mt-2 text-sm">Enter a valid email.</p>}
          {done && !errors.email && <p role="status" className="mt-2 text-sm">Thanks! Demo signup recorded on this page.</p>}
        </form>
      </div>
      <div className="border-t border-white/20 px-5 py-5 text-center text-xs text-white/80">© Kind &amp; Co. · Demonstration storefront</div>
    </footer>
  );
}

