import { pizzasData } from '../api/pizzas';
import PizzaCard from '../components/PizzaCard';
import '../styles/pizza.css';

const OrderPizza = () => {
  return (
    <div className="order-pizza">
      <div className="order-container">
        <h1 className="order-title">Order Pizza</h1>
        <div className="pizza-grid">
          {pizzasData.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderPizza;
