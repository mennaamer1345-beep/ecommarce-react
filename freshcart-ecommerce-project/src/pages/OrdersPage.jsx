import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';

export default function OrdersPage() {
  const { user } = useAuth();
  const { getUserOrders } = useShop();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      const userId = user?.id || user?._id;
      if (!userId) {
        setLoading(false);
        return;
      }
      try {
        const data = await getUserOrders(userId);
        setOrders(Array.isArray(data) ? data : data?.data || []);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, [user]);

  return (
    <div className="container">
      <h2 className="section-title">My Orders</h2>
      {loading ? (
        <div>Loading orders...</div>
      ) : orders.length === 0 ? (
        <div className="card">No orders found.</div>
      ) : (
        orders.map((order) => (
          <div key={order._id || order.id} className="cart-item">
            <div>
              <div className="card-title">Order #{order._id || order.id}</div>
              <div className="card-meta">
                Payment: {order.paymentMethodType} | Paid: {order.isPaid ? 'Yes' : 'No'} | Delivered:{' '}
                {order.isDelivered ? 'Yes' : 'No'}
              </div>
            </div>
            <div style={{ fontWeight: 700 }}>${order.totalOrderPrice}</div>
          </div>
        ))
      )}
    </div>
  );
}
