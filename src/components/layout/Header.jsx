import { budgetLabel, budgetShopUrl } from '../../data/pricing';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, Sprout, User, X } from 'lucide-react';
import { categories } from '../../data/products';
import { useShop } from '../../context/ShopContext';
import BagDrawer from './BagDrawer';

const categoryPath = category => '/shop?category=' + encodeURIComponent(category);

function Wordmark({ onClick, className = "" }) {
  return (
    <Link to="/" onClick={onClick} className={"inline-flex shrink-0 items-center gap-1.5 sm:gap-2 " + className} aria-label="Kind & Co. home">
      <Sprout size={23} strokeWidth={1.5} aria-hidden="true" />
      <span className="font-display text-2xl leading-none tracking-tight sm:text-3xl">kind &amp; co.</span>
    </Link>
  );
}

export default function Header() {
  const header = useRef(null);
  const menu = useRef(null);
  const bag = useRef(null);
  const searchButton = useRef(null);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { pathname, search: locationSearch } = useLocation();
  const { cart } = useShop();
  const bagCount = cart.reduce((count, item) => count + item.qty, 0);
  const currentCategory = new URLSearchParams(locationSearch).get('category');

  const home = pathname === '/';
  const [scrollMode, setScrollMode] = useState('top');

  useEffect(() => {
    if (!home) return;

    let anchor = Math.max(0, window.scrollY);
    let mode = anchor <= 12 ? 'top' : 'shown';
    setScrollMode(mode);

    function updateScrollMode() {
      const position = Math.max(0, window.scrollY);
      const delta = position - anchor;
      if (position <= 12) mode = 'top';
      else if (delta >= 12 && position >= 84) mode = 'hidden';
      else if (delta <= -12 || mode === 'top') mode = 'shown';
      if (position <= 12 || Math.abs(delta) >= 12) anchor = position;
      setScrollMode(mode);
    }

    window.addEventListener('scroll', updateScrollMode, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollMode);
  }, [home]);

  useEffect(() => {
    const element = header.current;
    const root = document.documentElement;
    const measure = () => root.style.setProperty('--store-header-height', element.offsetHeight + 'px');
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--store-header-height');
    };
  }, []);

  const headerState = home ? (search ? 'shown' : scrollMode) : 'standard';

  function closeSearch() {
    setSearch(false);
    searchButton.current?.focus();
  }

  return (
    <header ref={header} className="store-header" data-state={headerState} data-home={home}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-full focus:bg-white focus:text-ink focus:px-4 focus:py-2">Skip to content</a>
      <div className="store-announcement"><Link to={budgetShopUrl} className="underline-offset-2 hover:underline">Essentials {budgetLabel}</Link><span aria-hidden="true">·</span><span>Demo store · Shipping unavailable</span></div>
      <div className="mx-auto flex min-h-[66px] max-w-[1536px] items-center justify-between gap-1 px-2 sm:gap-3 sm:px-7 lg:px-10">
        <button type="button" className="icon-button lg:hidden" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current.showModal()}><Menu size={21} /></button>
        <Wordmark className="header-wordmark" />
        <nav className="site-nav hidden items-center gap-0.5 text-sm lg:flex" aria-label="Main navigation">
          {categories.map(category => <Link key={category} to={categoryPath(category)} aria-current={pathname === '/shop' && currentCategory === category ? 'page' : undefined}>{category}</Link>)}
          <Link to="/about" aria-current={pathname === '/about' ? 'page' : undefined}>Our story</Link>
          <Link to="/blog" aria-current={pathname === '/blog' ? 'page' : undefined}>Journal</Link>
        </nav>
        <div className="flex shrink-0 items-center">
          {home && <Link className="header-shop mr-1 hidden rounded-full border border-current px-3 py-2 text-sm font-semibold xl:inline-flex" to="/shop">Shop</Link>}
          <button ref={searchButton} type="button" className="icon-button" aria-expanded={search} aria-label={search ? 'Close search' : 'Search'} onClick={() => setSearch(value => !value)}>{search ? <X size={20} /> : <Search size={20} />}</button>
          <Link className="icon-button hidden sm:inline-grid" aria-label="Account" to="/account"><User size={20} /></Link>
          <Link className="icon-button hidden sm:inline-grid" aria-label="Wishlist" to="/wishlist"><Heart size={20} /></Link>
          <button type="button" className="icon-button relative" aria-label={`Open bag, ${bagCount} items`} aria-haspopup="dialog" onClick={() => bag.current.showModal()}>
            <ShoppingBag size={20} />
            {bagCount > 0 && <span className="absolute right-0 top-0 min-w-5 rounded-full bg-plum px-1 text-center text-xs leading-5 text-white">{bagCount}</span>}
          </button>
        </div>
      </div>
      <dialog ref={menu} aria-label="Shop menu" className="mobile-menu fixed inset-y-0 left-0 right-auto m-0 h-dvh max-h-none w-[min(22rem,90vw)] max-w-none overflow-y-auto bg-cream p-5 text-ink"
        onClick={event => { if (event.target === event.currentTarget && event.clientX > event.currentTarget.getBoundingClientRect().right) menu.current.close(); }}>
        <div className="mb-5 flex items-center justify-between border-b border-plum/20 pb-3">
          <Wordmark onClick={() => menu.current.close()} />
          <button type="button" className="icon-button" aria-label="Close menu" autoFocus onClick={() => menu.current.close()}><X size={22} /></button>
        </div>
        <nav aria-label="Mobile navigation" className="grid">
          {[['Shop all', '/shop'], ...categories.map(category => [category, categoryPath(category)]), ['Our story', '/about'], ['Journal', '/blog'], ['Account', '/account'], ['Wishlist', '/wishlist'], ['Contact', '/contact']].map(([label, to]) => (
            <Link className="border-b border-plum/15 py-3 font-medium hover:text-plum" key={to} to={to} onClick={() => menu.current.close()}>{label}</Link>
          ))}
        </nav>
      </dialog>
      <BagDrawer dialogRef={bag} />
      {search && (
        <form role="search" className="search-panel mx-auto flex max-w-3xl gap-2 px-4 pb-4"
          onKeyDown={event => { if (event.key === 'Escape') closeSearch(); }}
          onSubmit={event => {
            event.preventDefault();
            navigate(query.trim() ? '/shop?q=' + encodeURIComponent(query.trim()) : '/shop');
            setSearch(false);
          }}>
          <input type="search" autoFocus aria-label="Search products" className="w-0 flex-1" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search products" />
          <button className="btn">Search</button>
        </form>
      )}
    </header>
  );
}
