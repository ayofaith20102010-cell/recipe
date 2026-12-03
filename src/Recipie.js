import { useParams } from "react-router-dom";

const Recipie = ({ recipes }) => {
  const { id } = useParams();
  const recipe = recipes.find((item) => String(item.id) === id);

  if (!id) return <p>Select a recipe to explore.</p>;
  if (!recipe) {
    return <p>{recipes.length ? "Recipe not found." : "Loading recipe..."}</p>;
  }

  return (
    <div>
    <div className="recipe-page">

      <img src={recipe.photo} alt={recipe.name} />
      <h1>{recipe.name}</h1>
      <p>{recipe.description}</p>

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      <h2>Steps</h2>
      <ol>
        {recipe.steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </div>
    </div>
  );
};

export default Recipie;