import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, ChevronDown, Heart, Package, ShoppingBag } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import ProductGallery from '../components/product/ProductGallery';
import { products, money } from '../data/products';
import { useShop } from '../context/ShopContext';

const categoryGuides = {
  Diapers: { label: 'Diaper size', article: 'changing-station', title: 'Organizing a changing station' },
  'Baby Wipes': { label: 'Wipes per pack', article: 'diaper-bag', title: 'What to pack in a diaper bag' },
  'Baby Bath': { label: 'Product type', article: 'bath-time', title: 'Setting up for bath time' },
  'Baby Skincare': { label: 'Product format', article: 'bath-time', title: 'Setting up for bath time' },
  'Gift Sets': { label: 'Gift set type', article: 'baby-shower', title: 'Putting together a baby shower gift' },
};

export default function Product() {
  const { id } = useParams();
  const product = products.find(item => item.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const { add, cart, toggle, wishlist } = useShop();

  if (!product) return <section className="section"><h1 className="mb-5 text-5xl">Product not found</h1><Link className="btn" to="/shop">Shop all</Link></section>;

  const saved = wishlist.includes(product.id);
  const bagQuantity = cart.find(item => item.id === product.id)?.qty ?? 0;
  const badge = product.badge || (product.newArrival ? 'New arrival' : '');
  const categoryUrl = '/shop?category=' + encodeURIComponent(product.category);
  const guide = categoryGuides[product.category];
  const related = products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <>
      <section className="section">
        <nav className="mb-5 flex flex-wrap gap-2 text-sm font-medium text-plum" aria-label="Breadcrumb">
          <Link className="hover:underline" to="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          <Link className="hover:underline" to={categoryUrl}>{product.category}</Link>
        </nav>
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-10 lg:gap-14">
          <ProductGallery key={product.id} product={product} />
          <div className="editorial-card flex flex-col gap-5 p-5 sm:p-8 lg:p-10">
            {badge && <p className="eyebrow">{badge}</p>}
            <h1 className="text-4xl lg:text-6xl">{product.name}</h1>
            <p className="text-2xl font-semibold">{money(product.price)}</p>
            <p className="leading-relaxed text-ink/80">{product.description}</p>
            <label className="flex items-center gap-3 text-sm font-semibold">Quantity<input className="w-24" type="number" min="1" max="99" value={quantity} onChange={event => setQuantity(Math.max(1, Math.min(99, Math.trunc(Number(event.target.value)) || 1)))} /></label>
            <div className="grid gap-2 xl:grid-cols-2">
              <button className="btn gap-2" type="button" onClick={() => add(product, quantity)}><ShoppingBag size={17} aria-hidden="true" /> Add to bag</button>
              <button className="outline-btn gap-2" type="button" aria-pressed={saved} onClick={() => toggle(product.id)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" /> {saved ? 'Remove from wishlist' : 'Add to wishlist'}</button>
            </div>
            {bagQuantity > 0 && <p role="status" className="text-sm font-medium text-plum">{bagQuantity} in your bag. <Link to="/cart" className="underline">View bag</Link></p>}
            <div className="border-y border-plum/15">
              <details className="store-accordion">
                <summary className="flex min-h-12 items-center justify-between gap-3 py-3">Shipping and checkout<ChevronDown size={18} aria-hidden="true" /></summary>
                <p className="pb-4 leading-relaxed text-ink/80">You can try checkout in this demo storefront. Payment and shipping are unavailable.</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sage">
        <div className="section section-motion">
          <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-sm md:grid-cols-2">
            <div className="grid content-center gap-5 p-6 sm:p-9 lg:p-12">
              <Package size={26} className="text-plum" aria-hidden="true" />
              <h2 className="text-4xl lg:text-5xl">Product details</h2>
              <dl className="divide-y divide-plum/15 border-y border-plum/15 text-sm sm:text-base">
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 py-3">
                  <dt className="font-semibold">Category</dt>
                  <dd><Link className="underline underline-offset-4" to={categoryUrl}>{product.category}</Link></dd>
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 py-3">
                  <dt className="font-semibold">{guide.label}</dt>
                  <dd>{product.filterOption}</dd>
                </div>
              </dl>
              <p className="text-sm leading-relaxed text-ink/80">Packaging images are illustrative. Refer to the catalog description above for the listed quantity and contents.</p>
              <Link to={'/blog?article=' + guide.article} className="inline-flex min-h-11 items-center gap-2 justify-self-start text-sm font-semibold text-plum underline-offset-4 hover:underline">
                <BookOpen className="shrink-0" size={18} aria-hidden="true" />{guide.title}
              </Link>
            </div>
            <img className="aspect-[5/4] h-full min-h-0 w-full object-cover" src={product.images[2]} alt={product.name + ' styled product photo'} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-products">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-products" className="text-4xl lg:text-5xl">You might also like</h2>
            <Link className="outline-btn" to={categoryUrl}>Explore {product.category}</Link>
          </div>
          <div className="reveal-grid grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {related.map(item => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
    </>
  );
}

