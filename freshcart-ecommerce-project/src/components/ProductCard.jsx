import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product }) {
  const { isAuthenticated } = useAuth();
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const [statusMsg, setStatusMsg] = useState('');

  const productId = product._id || product.id;
  const isWishlisted = wishlist.some((item) => (item._id || item.id) === productId);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      setStatusMsg('Please login first');
      return;
    }
    try {
      await addToCart(productId);
      setStatusMsg('Added to cart');
    } catch {
      setStatusMsg('Could not add');
    }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      setStatusMsg('Please login first');
      return;
    }
    try {
      await toggleWishlist(productId);
      setStatusMsg(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
    } catch {
      setStatusMsg('Action failed');
    }
  };

  return (
    <div className="card">
      <div>
        <Link to={`/products/${productId}`}>
          <img src={product.imageCover} alt={product.title} />
        </Link>
        <div className="card-meta">{product.category?.name}</div>
        <Link to={`/products/${productId}`} className="card-title">
          {product.title?.split(' ').slice(0, 4).join(' ')}
        </Link>
      </div>

      <div>
        <div className="price-row">
          <span>${product.price}</span>
          <span>Rating {product.ratingsAverage}</span>
        </div>
        <div className="actions-row" style={{ marginTop: '0.6rem' }}>
          <button onClick={handleAddToCart} className="btn btn-sm" style={{ flex: 1 }}>
            Add to Cart
          </button>
          <button onClick={handleWishlist} className="btn btn-outline btn-sm">
            {isWishlisted ? 'Saved' : 'Wish'}
          </button>
        </div>
        {statusMsg && <div className="card-meta" style={{ marginTop: '0.35rem' }}>{statusMsg}</div>}
      </div>
    </div>
  );
}
