import { useCart } from '../context/CartContext';
import '../styles/cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, increaseQty, decreaseQty, clearCart } =
    useCart();

  const pizzaTotal = cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const ingredientsTotal = cartItems.reduce((total, item) => {
    return total + (item.ingredientCost || 0) * item.quantity;
  }, 0);

  const grandTotal = pizzaTotal + ingredientsTotal;

  const handlePay = () => {
    alert('Order placed successfully');
    clearCart();
  };

  return (
    <div className="cart">
      <div className="cart-container">
        <h1 className="cart-title">My Cart</h1>
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.length === 0 ? (
              <p className="empty-cart">Your cart is empty</p>
            ) : (
              <>
                <div className="items-list">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div className="item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="item-details">
                        <h3 className="item-name">{item.name}</h3>
                        <p className="item-price">₹{item.price}</p>
                      </div>
                      <div className="item-quantity">
                        <button
                          className="qty-btn"
                          onClick={() => decreaseQty(item.id)}
                        >
                          -
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() => increaseQty(item.id)}
                        >
                          +
                        </button>
                      </div>
                      <div className="item-total">
                        ₹{item.price * item.quantity}
                      </div>
                      <button
                        className="delete-btn"
                        onClick={() => removeFromCart(item.id)}
                        title="Delete item"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-subtotal">
                  <span>Sub Total :</span>
                  <strong>₹{pizzaTotal}</strong>
                </div>
              </>
            )}
          </div>

          <div className="cart-summary">
            <div className="summary-box">
              <div className="summary-heading">The total amount of</div>
              <div className="summary-row">
                <span className="summary-label">Pizza</span>
                <span className="summary-value">₹{pizzaTotal}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Ingredients</span>
                <span className="summary-value">₹{ingredientsTotal}</span>
              </div>
              <div className="summary-row total">
                <span className="summary-label">Total</span>
                <span className="summary-value">₹{grandTotal}</span>
              </div>
              <div className="summary-buttons">
                <button
                  className="pay-btn"
                  onClick={handlePay}
                  disabled={cartItems.length === 0}
                >
                  Pay
                </button>
                <button
                  className="clear-btn"
                  onClick={clearCart}
                  disabled={cartItems.length === 0}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
