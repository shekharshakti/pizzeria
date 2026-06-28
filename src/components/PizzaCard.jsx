import { useCart } from '../context/CartContext';
import '../styles/pizza.css';

const PizzaCard = ({ pizza }) => {
  const { addToCart } = useCart();
  const toppings = pizza.toppings || pizza.topping || [];

  const handleAddToCart = () => {
    addToCart(pizza);
  };

  return (
    <div className="pizza-card">
      <div className="pizza-image">
        <img src={pizza.image} alt={pizza.name} />
      </div>
      <div className="pizza-content">
        <div className="pizza-header">
          <div>
            <h3 className="pizza-name">{pizza.name}</h3>
            <p className="pizza-description">{pizza.description}</p>
          </div>
          <span className={`pizza-type ${pizza.type}`}>
            {pizza.type === 'veg' ? 'Veg' : 'Non-Veg'}
          </span>
        </div>
        <p className="pizza-price">₹{pizza.price}</p>
        <div className="pizza-details">
          <div className="pizza-ingredients">
            <strong>Ingredients:</strong>
            <p>{pizza.ingredients.join(', ')}</p>
          </div>
          <div className="pizza-toppings">
            <strong>Toppings:</strong>
            <p>{toppings.join(', ')}</p>
          </div>
        </div>
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default PizzaCard;
