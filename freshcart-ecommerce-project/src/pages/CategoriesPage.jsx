import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/categories').then(({ data }) => setCategories(data.data || []));
  }, []);

  return (
    <div className="container">
      <h2 className="section-title">Categories</h2>
      <div className="grid">
        {categories.map((cat) => (
          <Link key={cat._id} to={`/products?category=${cat._id}`} className="card">
            <img src={cat.image} alt={cat.name} />
            <div className="card-title">{cat.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
