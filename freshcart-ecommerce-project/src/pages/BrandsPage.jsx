import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function BrandsPage() {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    api.get('/brands').then(({ data }) => setBrands(data.data || []));
  }, []);

  return (
    <div className="container">
      <h2 className="section-title">Brands</h2>
      <div className="grid">
        {brands.map((brand) => (
          <Link key={brand._id} to={`/products?brand=${brand._id}`} className="card">
            <img src={brand.image} alt={brand.name} />
            <div className="card-title">{brand.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
