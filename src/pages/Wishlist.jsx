import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';

export default function Wishlist() {
  const { wishlist } = useShop();
  const saved = products.filter(product => wishlist.includes(product.id));

  return (
    <section className="section">
      <h1 className="mb-8 text-5xl">Wishlist</h1>
      {saved.length ? (
        <div className="reveal-grid grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {saved.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="rounded-3xl bg-cream p-6">
          <p>No favorites yet.</p>
          <Link className="btn mt-4" to="/shop">Explore baby care</Link>
        </div>
      )}
    </section>
  );
}

