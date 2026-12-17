import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { cartCount, wishlist } = useShop();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        FreshCart
      </Link>

      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Home
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Products
        </NavLink>
        <NavLink to="/categories" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Categories
        </NavLink>
        <NavLink to="/brands" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Brands
        </NavLink>
        <NavLink to="/wishlist" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Wishlist<span className="badge">{wishlist.length}</span>
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Cart<span className="badge">{cartCount}</span>
        </NavLink>
        {isAuthenticated && (
          <NavLink to="/orders" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Orders
          </NavLink>
        )}
      </div>

      <div className="actions-row">
        {isAuthenticated ? (
          <>
            <Link to="/change-password" className="btn btn-outline btn-sm">
              {user?.name || 'Account'}
            </Link>
            <button onClick={logout} className="btn btn-danger btn-sm">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline btn-sm">
              Login
            </Link>
            <Link to="/register" className="btn btn-sm">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
