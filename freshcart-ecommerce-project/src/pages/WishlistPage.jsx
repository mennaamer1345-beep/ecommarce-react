import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useShop();

  return (
    <div className="container">
      <h2 className="section-title">Wishlist</h2>
      {wishlist.length === 0 ? (
        <div className="card">Your wishlist is empty.</div>
      ) : (
        <div className="grid">
          {wishlist.map((item) => (
            <ProductCard key={item._id || item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
}
