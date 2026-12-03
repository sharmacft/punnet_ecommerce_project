import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Account, { OrderHistory, Profile } from './pages/Account';
import { About, Blog, Contact } from './pages/Info';

export default function App() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const title = document.querySelector('#main-content h1')?.textContent;
    document.title = pathname === '/' || !title ? 'Kind & Co. | Everyday baby care' : title + ' | Kind & Co.';
  }, [pathname, search]);

  return (
    <>
      <Header />
      <main key={pathname} id="main-content" tabIndex={-1} className="storefront-page min-h-[65vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account" element={<Account />} />
          <Route path="/account/profile" element={<Profile />} />
          <Route path="/account/orders" element={<OrderHistory />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<section className="section"><h1 className="mb-5 text-5xl">Page not found</h1><Link className="btn" to="/">Return home</Link></section>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

