import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/navbar.css';

const Navbar = () => {
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          <span className="navbar-logo-icon">🍕</span>
          <span>Pizzeria</span>
        </NavLink>
        <div className="navbar-center">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/order" className="nav-link">
            Order Pizza
          </NavLink>
          <NavLink to="/build" className="nav-link">
            Build Ur Pizza
          </NavLink>
        </div>
        <NavLink to="/cart" className="navbar-cart">
          <span className="cart-icon">🛒</span>
          Shopping Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
