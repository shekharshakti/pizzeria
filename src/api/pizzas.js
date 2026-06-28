import pizzaData from './pizza.json';
import ingredientData from './ingredient.json';

export const pizzasData = pizzaData.map((pizza) => ({
  ...pizza,
  price: Number(pizza.price),
  toppings: pizza.topping || pizza.toppings || [],
}));

export const ingredientsData = ingredientData.map((ingredient) => ({
  ...ingredient,
  name: ingredient.name || ingredient.tname,
  price: Number(ingredient.price),
}));
