import '../styles/build.css';

const IngredientRow = ({ ingredient, selected, onToggle }) => {
  return (
    <tr className={`ingredient-row ${selected ? 'selected' : ''}`}>
      <td className="ingredient-image">
        <img src={ingredient.image} alt={ingredient.name} />
      </td>
      <td className="ingredient-name">{ingredient.name}</td>
      <td className="ingredient-price">₹{ingredient.price}</td>
      <td className="ingredient-checkbox">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onToggle(ingredient.id)}
            className="checkbox-input"
          />
          Add
        </label>
      </td>
    </tr>
  );
};

export default IngredientRow;
