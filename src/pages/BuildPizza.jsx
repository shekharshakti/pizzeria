import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ingredientsData } from '../api/pizzas';
import { useCart } from '../context/CartContext';
import IngredientRow from '../components/IngredientRow';
import '../styles/build.css';

const BuildPizza = () => {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const basePrice = 200;
  const ingredientCost = selectedIngredients.reduce((total, id) => {
    const ingredient = ingredientsData.find((ing) => ing.id === id);
    return total + (ingredient ? ingredient.price : 0);
  }, 0);
  const totalCost = basePrice + ingredientCost;

  const handleIngredientToggle = (ingredientId) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredientId)
        ? prev.filter((id) => id !== ingredientId)
        : [...prev, ingredientId]
    );
  };

  const handleBuildPizza = () => {
    const selectedItems = selectedIngredients.map((id) =>
      ingredientsData.find((ing) => ing.id === id)
    );

    const customPizza = {
      id: Date.now(),
      name: 'Custom Pizza',
      price: basePrice,
      basePrice,
      type: 'veg',
      image: 'https://thumb9.shutterstock.com/display_pic_with_logo/376831/127528958/stock-photo-delicious-italian-pizza-over-white-127528958.jpg',
      description: 'Build your own pizza with fresh ingredients',
      ingredients: selectedItems.map((item) => item?.name || ''),
      toppings: selectedItems.map((item) => item?.name || ''),
      ingredientCost,
      quantity: 1,
    };
    addToCart(customPizza);
    navigate('/cart');
  };

  return (
    <div className="build-pizza">
      <div className="build-container">
        <h1 className="build-title">Pizzeria now gives you options to build your own pizza.</h1>
        <p className="build-description">
          Customize your pizza by choosing ingredients from the list given below.
        </p>
        <table className="ingredients-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Ingredient</th>
              <th>Price</th>
              <th>Add</th>
            </tr>
          </thead>
          <tbody>
            {ingredientsData.map((ingredient) => (
              <IngredientRow
                key={ingredient.id}
                ingredient={ingredient}
                selected={selectedIngredients.includes(ingredient.id)}
                onToggle={handleIngredientToggle}
              />
            ))}
          </tbody>
        </table>
        <div className="build-summary">
          <p className="total-cost">Total Cost : ₹{totalCost}</p>
          <button
            className="build-pizza-btn"
            onClick={handleBuildPizza}
            disabled={selectedIngredients.length === 0}
          >
            Build Ur Pizza
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuildPizza;
