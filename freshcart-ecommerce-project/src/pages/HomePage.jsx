import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHome() {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products?limit=8'),
        ]);
        setCategories(catRes.data.data || []);
        setFeaturedProducts(prodRes.data.data || []);
      } finally {
        setLoading(false);
      }
    }
    loadHome();
  }, []);

  if (loading) {
    return <div className="container">Loading storefront...</div>;
  }

  return (
    <div className="container">
      <h2 className="section-title">Shop by Category</h2>
      <div className="grid" style={{ marginBottom: '2rem' }}>
        {categories.slice(0, 6).map((cat) => (
          <Link key={cat._id} to={`/products?category=${cat._id}`} className="card">
            <img src={cat.image} alt={cat.name} />
            <div className="card-title">{cat.name}</div>
          </Link>
        ))}
      </div>

      <h2 className="section-title">Featured Products</h2>
      <div className="grid">
        {featuredProducts.map((prod) => (
          <ProductCard key={prod._id} product={prod} />
        ))}
      </div>
    </div>
  );
}
