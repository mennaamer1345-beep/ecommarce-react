import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchDetails() {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data.data);
      setActiveImg(data.data?.imageCover || '');
    }
    fetchDetails();
  }, [id]);

  if (!product) {
    return <div className="container">Loading product details...</div>;
  }

  const isWishlisted = wishlist.some((item) => (item._id || item.id) === product._id);

  const handleAdd = async () => {
    if (!isAuthenticated) {
      setMessage('Please login first.');
      return;
    }
    await addToCart(product._id);
    setMessage('Added to cart.');
  };

  const handleWish = async () => {
    if (!isAuthenticated) {
      setMessage('Please login first.');
      return;
    }
    await toggleWishlist(product._id);
    setMessage(isWishlisted ? 'Removed from wishlist.' : 'Added to wishlist.');
  };

  return (
    <div className="container">
      <div className="card" style={{ gap: '1.25rem' }}>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          <div>
            <img src={activeImg} alt={product.title} style={{ height: '320px' }} />
            <div className="actions-row" style={{ marginTop: '0.75rem', flexWrap: 'wrap' }}>
              {(product.images || []).map((img) => (
                <img
                  key={img}
                  src={img}
                  alt=""
                  onClick={() => setActiveImg(img)}
                  style={{ width: '64px', height: '64px', cursor: 'pointer' }}
                />
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="card-meta">
              {product.category?.name} | {product.brand?.name}
            </div>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <div className="price-row">
              <span style={{ fontSize: '1.25rem' }}>${product.price}</span>
              <span>Rating {product.ratingsAverage}</span>
            </div>
            <div className="actions-row">
              <button onClick={handleAdd} className="btn">
                Add to Cart
              </button>
              <button onClick={handleWish} className="btn btn-outline">
                {isWishlisted ? 'Remove Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
            {message && <div className="alert-success">{message}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
