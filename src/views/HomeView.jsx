import { budgetLabel, budgetShopUrl } from '../data/pricing';
import { ArrowRight, Bath, ChevronDown, Gift, Heart, PackageCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import HomeRail from '../components/home/HomeRail';
import ProductCard from '../components/product/ProductCard';
import { categories, products } from '../data/products';
import { journal } from '../data/journal';

const categoryUrl = category => '/shop?category=' + encodeURIComponent(category);
const categoryCards = categories.map(category => ({
  title: category,
  image: products.find(product => product.category === category).image,
  to: categoryUrl(category),
}));
const favorites = products.filter(product => [7, 6, 2, 5].includes(product.id));
const newArrivals = products.filter(product => product.newArrival);
const collections = [
  { title: 'Changing essentials', image: '/images/baby-diapers.jpg', to: categoryUrl('Diapers'), copy: 'Diapers for newborn days through toddler training.' },
  { title: 'The bath-time edit', image: '/images/baby-wash.jpg', to: categoryUrl('Baby Bath'), copy: 'Washes, shampoo, and bubbles for little bathers.' },
  { title: 'Gifts for new parents', image: '/images/baby-gift-set.jpg', to: categoryUrl('Gift Sets'), copy: 'Sets for first visits, showers, and bedtime.' },
];
const questions = [
  { title: 'How do I choose a diaper size?', text: 'Open the Diapers category and use the size filter to compare the sizes available. The pack count is listed on each product page.' },
  { title: 'Which products are listed as fragrance-free?', text: 'The Everyday Baby Wipes and Baby Moisturizing Cream are described as fragrance-free in the catalog.' },
  { title: 'What comes in a gift set?', text: 'Each gift set page lists the items included. You can filter gift sets by newborn, bath essentials, bedtime, or travel.' },
  { title: 'Can I place a real order?', text: 'This is a demonstration storefront. You can try checkout and view the demo order in your browser tab. Payments and shipping are unavailable.' },
];

function PhotoCard({ title, image, to, category = false, copy }) {
  return (
    <Link to={to} className={category ? 'category-card group' : 'collection-card group'}>
      <span className="image-link">
        <img className="aspect-square w-full object-cover" src={image} alt="" loading="lazy" decoding="async" />
      </span>
      <span className="flex items-center justify-between gap-2 px-2 pb-2 pt-3 text-sm font-semibold sm:text-base">
        {title}<ArrowRight className="shrink-0 transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1" size={17} aria-hidden="true" />
      </span>
      {copy && <span className="block px-2 pb-2 text-sm leading-relaxed text-ink/80">{copy}</span>}
    </Link>
  );
}

function SectionHeading({ title, action }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <h2 className="text-4xl md:text-5xl">{title}</h2>
      {action}
    </div>
  );
}

function ProductEdit({ title, items }) {
  return (
    <section className="section">
      <SectionHeading title={title} action={<Link to="/shop" className="outline-btn">Shop all</Link>} />
      <div className="product-grid reveal-grid grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {items.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}

export default function HomeView() {
  return (
    <>
      <Hero />
      <section className="section">
        <SectionHeading title="Shop by category" action={<Link to="/shop" className="outline-btn">Shop all</Link>} />
        <div className="category-grid reveal-grid grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {categoryCards.map(category => <PhotoCard key={category.title} category {...category} />)}
        </div>
      </section>
      <div className="bg-cream">
        <ProductEdit title="Bestseller & everyday favorites" items={favorites} />
      </div>
      <section className="section section-motion">
        <div className="grid overflow-hidden rounded-[2rem] bg-[#e8e1f2] md:grid-cols-2">
          <div className="grid content-center justify-items-start gap-4 p-6 sm:p-10 lg:p-14">
            <p className="eyebrow"><Sparkles size={16} aria-hidden="true" /> Budget-friendly care</p>
            <h2 className="text-4xl md:text-5xl">Little essentials {budgetLabel}</h2>
            <p className="max-w-sm leading-relaxed text-ink/80">Stock the changing basket or top up the diaper bag with wipes and other everyday extras.</p>
            <Link to={budgetShopUrl} className="btn">Shop {budgetLabel}</Link>
          </div>
          <div className="overflow-hidden">
            <img src="/images/baby-wipes.jpg" alt="Kind & Co. everyday baby wipes" className="parallax-photo aspect-[5/3] h-full w-full object-cover" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>
      <ProductEdit title="New arrivals" items={newArrivals} />
      <div className="bg-[#edf2f6]">
        <section className="section">
          <SectionHeading title="Featured collections" />
          <div className="reveal-grid grid gap-4 sm:grid-cols-3 lg:gap-5">
            {collections.map(collection => <PhotoCard key={collection.title} {...collection} />)}
          </div>
        </section>
      </div>
      <section className="section section-motion grid items-center gap-8 md:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-[2rem]">
          <img src="/images/baby-care-hero.jpg" alt="Kind & Co. baby care products on a nursery blanket" className="aspect-[5/4] w-full object-cover" loading="lazy" decoding="async" />
        </div>
        <div className="space-y-5">
          <h2 className="text-4xl md:text-5xl">Baby care essentials</h2>
          <p className="max-w-md leading-relaxed">Bring together diapers, wipes, bath products, and skincare for the everyday routines you share.</p>
          <Link to="/shop" className="btn">Browse baby care</Link>
        </div>
      </section>
      <div className="bg-sage">
        <section className="section">
          <SectionHeading title="Why choose Kind & Co.?" />
          <div className="reveal-grid grid gap-3 sm:grid-cols-3">
            {[[PackageCheck, 'Clear pack details', 'Compare sizes and quantities before adding to your bag.'], [Bath, 'Shop by routine', 'Find what you need for changing, bath time, or daily skincare.'], [Gift, 'Easy-to-compare gifts', 'Check what’s in each set and shop by occasion.']].map(([Icon, title, copy]) => (
              <article className="rounded-3xl bg-white px-6 py-7" key={title}>
                <Icon className="mb-4 text-plum" size={27} aria-hidden="true" />
                <h3 className="font-display text-2xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink/80">{copy}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
      <section className="section grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start lg:gap-14">
        <div className="rounded-[2rem] bg-[#faece9] p-6 sm:p-9">
          <Heart size={25} className="mb-4 text-plum" aria-hidden="true" />
          <h2 className="text-4xl">Customer reviews</h2>
          <p className="mt-3 leading-relaxed text-ink/80">There are no published customer reviews yet.</p>
        </div>
        <div>
          <h2 className="mb-5 text-4xl">Frequently asked questions</h2>
          <div className="divide-y divide-plum/15 border-y border-plum/15">
            {questions.map(({ title, text }) => (
              <details key={title} className="store-accordion">
                <summary className="flex min-h-12 items-center justify-between gap-3 py-3">{title}<ChevronDown className="shrink-0 transition-transform" size={18} aria-hidden="true" /></summary>
                <p className="pb-4 leading-relaxed text-ink/80">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <HomeRail title="From the journal" items={journal} action={<Link to="/blog" className="outline-btn">All articles</Link>} renderItem={({ id, title, image }) => (
        <PhotoCard title={title} image={'/images/' + image + '.jpg'} to={'/blog?article=' + id} />
      )} />
    </>
  );
}
