import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Package, UserRound } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { money } from '../data/products';

const profileKey = 'kind-demo-profile';

function readProfile() {
  try { return JSON.parse(sessionStorage.getItem(profileKey)); }
  catch { return null; }
}

export default function Account() {
  const [signup, setSignup] = useState(false);
  const [demoProfile, setDemoProfile] = useState(readProfile);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  function submit({ name, email }) {
    const profile = { name: signup ? name.trim() : '', email: email.trim() };
    try {
      sessionStorage.setItem(profileKey, JSON.stringify(profile));
    } catch {
      setDemoProfile(profile);
      return;
    }
    navigate('/account/profile');
  }

  if (demoProfile) return <ProfileView profile={demoProfile} onSignOut={() => {
    try { sessionStorage.removeItem(profileKey); } catch { /* The in-memory profile can still be cleared. */ }
    setDemoProfile(null);
  }} />;

  return (
    <section className="section max-w-lg">
      <h1 className="mb-3 text-5xl">{signup ? 'Create account' : 'Sign in'}</h1>
      <p className="mb-6 text-ink/80">Demo account. Use sample details to preview your profile.</p>
      <form className="editorial-card grid gap-4 p-5 sm:p-8" onSubmit={handleSubmit(submit)}>
        {signup && <label className="field">Name<input autoComplete="name" {...register('name', { required: signup })} /></label>}
        <label className="field">Email<input type="email" autoComplete="email" {...register('email', { required: true })} /></label>
        <label className="field">Password<input type="password" autoComplete={signup ? 'new-password' : 'current-password'} {...register('password', { required: true, minLength: 6 })} /></label>
        {Object.keys(errors).length > 0 && <p role="alert" className="text-red-700">Complete every field and use at least six characters for your password.</p>}
        <button className="btn w-full">{signup ? 'Register' : 'Sign in'}</button>
      </form>
      <div className="mt-4 flex flex-wrap items-center gap-x-5">
        <button className="min-h-11 underline underline-offset-4" onClick={() => setSignup(!signup)}>{signup ? 'Already registered?' : 'Create account'}</button>
        <Link className="underline underline-offset-4" to="/account/orders">Order history</Link>
      </div>
    </section>
  );
}

function ProfileView({ profile, onSignOut }) {
  return (
    <section className="section max-w-2xl">
      <h1 className="mb-6 text-5xl">Your profile</h1>
      <div className="editorial-card p-6 sm:p-8">
        <UserRound size={26} className="mb-4 text-plum" aria-hidden="true" />
        {profile ? (
          <>
            {profile.name && <p className="break-words text-xl font-semibold">{profile.name}</p>}
            <p className="break-all text-ink/80">{profile.email}</p>
            <p className="mt-3 text-sm">Demo profile for this browser tab.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link className="btn" to="/account/orders">Order history</Link>
              <button type="button" className="outline-btn" onClick={onSignOut}>Sign out</button>
            </div>
          </>
        ) : <Link className="btn" to="/account">Sign in to preview profile</Link>}
      </div>
    </section>
  );
}

export function Profile() {
  const navigate = useNavigate();
  const [profile] = useState(readProfile);

  return <ProfileView profile={profile} onSignOut={() => {
    try { sessionStorage.removeItem(profileKey); } catch { /* Browser storage may be unavailable. */ }
    navigate('/account');
  }} />;
}

const orderDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'long' });

export function OrderHistory() {
  const { orders } = useShop();

  return (
    <section className="section max-w-3xl">
      <Link to="/account/profile" className="mb-4 inline-block text-sm underline">Your profile</Link>
      <h1 className="mb-3 text-5xl">Order history</h1>
      <p className="mb-6 text-ink/80">Demo orders from this browser tab.</p>
      {orders.length ? (
        <ul className="grid gap-4">
          {orders.map(order => (
            <li key={order.id} className="editorial-card p-5 sm:p-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl">{orderDate.format(new Date(order.date))}</h2>
                <span className="rounded-full bg-sage px-3 py-1 text-sm font-semibold">Demo completed</span>
              </div>
              <ul className="space-y-2">
                {order.items.map(item => <li key={item.id} className="flex justify-between gap-4"><Link className="hover:underline" to={'/product/' + item.id}>{item.name}</Link><span className="shrink-0">Qty {item.qty}</span></li>)}
              </ul>
              <p className="mt-4 flex justify-between gap-3 border-t border-plum/15 pt-4 font-semibold">Total <span>{money(order.total)}</span></p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-3xl bg-sage p-6">
          <Package className="mb-3 text-plum" aria-hidden="true" />
          <p className="mb-4">No demo orders yet.</p>
          <Link className="btn" to="/shop">Explore baby care</Link>
        </div>
      )}
    </section>
  );
}
