import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function CartPage() {
  const navigate = useNavigate();
  const {
    cart,
    updateCartQuantity,
    removeCartItem,
    clearCart,
    createCashOrder,
    createOnlineCheckout,
  } = useShop();

  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const items = cart?.products || [];

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!cart?._id) return;
    setError('');
    setFeedback('');
    setSubmitting(true);
    try {
      const shippingAddress = { details, phone, city };
      if (paymentMethod === 'cash') {
        await createCashOrder(cart._id, shippingAddress);
        setFeedback('Cash order created successfully.');
        setTimeout(() => navigate('/orders'), 800);
      } else {
        const session = await createOnlineCheckout(cart._id, shippingAddress);
        const checkoutUrl = session?.session?.url;
        if (checkoutUrl) {
          window.location.href = checkoutUrl;
        } else {
          setFeedback('Online checkout session created.');
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h2 className="section-title">Shopping Cart</h2>

      {items.length === 0 ? (
        <div className="card">Your cart is currently empty.</div>
      ) : (
        <>
          {items.map((entry) => {
            const prodId = entry.product._id || entry.product.id;
            return (
              <div key={entry._id || prodId} className="cart-item">
                <div className="actions-row">
                  <img
                    src={entry.product.imageCover}
                    alt={entry.product.title}
                    style={{ width: '70px', height: '70px', objectFit: 'contain' }}
                  />
                  <div>
                    <div className="card-title">{entry.product.title}</div>
                    <div className="card-meta">Unit Price: ${entry.price}</div>
                  </div>
                </div>

                <div className="actions-row">
                  <button
                    onClick={() => updateCartQuantity(prodId, entry.count - 1)}
                    className="btn btn-outline btn-sm"
                  >
                    -
                  </button>
                  <span>{entry.count}</span>
                  <button
                    onClick={() => updateCartQuantity(prodId, entry.count + 1)}
                    className="btn btn-outline btn-sm"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeCartItem(prodId)}
                    className="btn btn-danger btn-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}

          <div className="summary-box">
            <div className="price-row" style={{ marginBottom: '1rem' }}>
              <span>Total Cart Price:</span>
              <span>${cart?.totalCartPrice || 0}</span>
            </div>

            <form onSubmit={handleCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <input
                type="text"
                className="input"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
              <input
                type="tel"
                className="input"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <input
                type="text"
                className="input"
                placeholder="Street address details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                required
              />
              <select
                className="select"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="cash">Cash on Delivery</option>
                <option value="online">Online Payment (Stripe)</option>
              </select>

              {error && <div className="alert-error">{error}</div>}
              {feedback && <div className="alert-success">{feedback}</div>}

              <div className="actions-row">
                <button type="submit" className="btn" disabled={submitting}>
                  {submitting ? 'Processing...' : 'Place Order'}
                </button>
                <button type="button" onClick={clearCart} className="btn btn-outline">
                  Clear Cart
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
