import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const fetchCart = async () => {
    if (!isAuthenticated) {
      setCart(null);
      return;
    }
    try {
      const { data } = await api.get('/cart');
      setCart(data.data);
    } catch {
      setCart(null);
    }
  };

  const fetchWishlist = async () => {
    if (!isAuthenticated) {
      setWishlist([]);
      return;
    }
    try {
      const { data } = await api.get('/wishlist');
      setWishlist(data.data || []);
    } catch {
      setWishlist([]);
    }
  };

  useEffect(() => {
    fetchCart();
    fetchWishlist();
  }, [isAuthenticated]);

  const addToCart = async (productId) => {
    const { data } = await api.post('/cart', { productId });
    setCart(data.data);
    return data;
  };

  const updateCartQuantity = async (productId, count) => {
    if (count < 1) {
      return removeCartItem(productId);
    }
    const { data } = await api.put(`/cart/${productId}`, { count });
    setCart(data.data);
    return data;
  };

  const removeCartItem = async (productId) => {
    const { data } = await api.delete(`/cart/${productId}`);
    setCart(data.data);
    return data;
  };

  const clearCart = async () => {
    await api.delete('/cart');
    setCart(null);
  };

  const toggleWishlist = async (productId) => {
    const exists = wishlist.some((item) => item._id === productId || item.id === productId);
    if (exists) {
      await api.delete(`/wishlist/${productId}`);
    } else {
      await api.post('/wishlist', { productId });
    }
    await fetchWishlist();
  };

  const createCashOrder = async (cartId, shippingAddress) => {
    const { data } = await api.post(`/orders/${cartId}`, { shippingAddress });
    await fetchCart();
    return data;
  };

  const createOnlineCheckout = async (cartId, shippingAddress) => {
    const returnUrl = encodeURIComponent(window.location.origin);
    const { data } = await api.post(
      `/orders/checkout-session/${cartId}?url=${returnUrl}`,
      { shippingAddress }
    );
    return data;
  };

  const getUserOrders = async (userId) => {
    const { data } = await api.get(`/orders/user/${userId}`);
    return data;
  };

  const cartCount =
    cart?.products?.reduce((acc, item) => acc + (item.count || 1), 0) || 0;

  return (
    <ShopContext.Provider
      value={{
        cart,
        cartCount,
        wishlist,
        fetchCart,
        fetchWishlist,
        addToCart,
        updateCartQuantity,
        removeCartItem,
        clearCart,
        toggleWishlist,
        createCashOrder,
        createOnlineCheckout,
        getUserOrders,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}
