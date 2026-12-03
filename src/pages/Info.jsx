import { Link, useSearchParams } from 'react-router-dom';
import { journal } from '../data/journal';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

export function About() {
  return (
    <section className="section">
      <div className="grid overflow-hidden rounded-[2rem] bg-[#edf2e8] md:grid-cols-2">
        <div className="grid content-center justify-items-start gap-5 p-6 sm:p-10 lg:p-14">
          <h1 className="text-5xl sm:text-6xl">Our story</h1>
          <p className="max-w-md leading-relaxed text-ink/80">Kind &amp; Co. brings diapers, bath products, and baby gifts together around the routines families share every day.</p>
          <p className="max-w-md leading-relaxed text-ink/80">Explore the collection by routine, compare pack details, or find a gift for a growing family. Kind &amp; Co. is a fictional demonstration brand.</p>
          <Link className="btn" to="/shop">Explore baby care</Link>
        </div>
        <img src="/images/baby-gift-set.jpg" className="aspect-[5/4] h-full w-full object-cover" alt="Kind & Co. baby bath gift set" decoding="async" />
      </div>
    </section>
  );
}

export function Blog() {
  const [params] = useSearchParams();
  const article = journal.find(item => item.id === params.get('article'));
  if (article) {
    return (
      <article className="section grid gap-8 md:grid-cols-2">
        <img className="aspect-square w-full rounded-3xl object-cover" src={'/images/' + article.image + '.jpg'} alt="" />
        <div className="space-y-5">
          <Link className="underline" to="/blog">Back to journal</Link>
          <h1 className="text-4xl md:text-5xl">{article.title}</h1>
          <p className="leading-relaxed">{article.body}</p>
        </div>
      </article>
    );
  }

  return (
    <section className="section">
      <h1 className="mb-8 text-5xl">Our journal</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {journal.map(item => (
          <Link key={item.id} to={'/blog?article=' + item.id}>
            <span className="image-link"><img className="aspect-square w-full object-cover" src={'/images/' + item.image + '.jpg'} alt="" loading="lazy" /></span>
            <h2 className="mt-4 text-2xl">{item.title}</h2>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [done, setDone] = useState(false);

  return (
    <section className="section grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
      <div className="self-start overflow-hidden rounded-3xl bg-sage p-6 sm:p-9">
        <h1 className="text-5xl sm:text-6xl">Contact us</h1>
        <p className="mt-4 max-w-sm leading-relaxed">Have a question about a product, gift set or your bag?</p>
        <Link to="/shop" className="outline-btn mt-5">Browse baby care</Link>
      </div>
      <form className="editorial-card grid gap-5 p-5 sm:p-8" noValidate onSubmit={handleSubmit(() => setDone(true))}>
        <label className="field">Name<input autoComplete="name" {...register('name', { required: 'Enter your name.' })} />{errors.name && <span className="text-red-700">{errors.name.message}</span>}</label>
        <label className="field">Email<input type="email" autoComplete="email" {...register('email', { required: 'Enter your email address.', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' } })} />{errors.email && <span className="text-red-700">{errors.email.message}</span>}</label>
        <label className="field">Message<textarea rows={5} {...register('message', { required: 'Enter a message.' })} />{errors.message && <span className="text-red-700">{errors.message.message}</span>}</label>
        <button className="btn justify-self-start">Submit</button>
        {done && <p role="status">Your message passed demo validation. This form is for demonstration only.</p>}
      </form>
    </section>
  );
}

