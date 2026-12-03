import { MdDeleteOutline } from "react-icons/md";

const Favorite = ({ fav, onDelete, onExplore, searchTerm }) => {
  const matchingFavorites = fav.filter((meal) =>
    meal.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="favorite-page">
      <header className="page-heading">
        <p>My collection</p>
        <h1>Favorite recipes</h1>
      </header>

      {fav.length === 0 ? (
        <div className="empty-state">
          <span>♡</span>
          <h2>No favorites yet</h2>
          <p>Tap the heart on a recipe to save it here.</p>
        </div>
      ) : matchingFavorites.length === 0 ? (
        <div className="empty-state">
          <span>⌕</span>
          <h2>No matching favorites</h2>
          <p>Try a different recipe name.</p>
        </div>
      ) : (
        <div className="favorite-grid">
          {matchingFavorites.map((meal) => (
            <div className="favorite-card" key={meal.id}>
              <img src={meal.photo} alt={meal.name} />
              <div className="favorite-card-copy">
                <h2>
                  {meal.name}
                  <button
                    type="button"
                    onClick={() => onDelete(meal.id)}
                  >
                    <MdDeleteOutline />
                  </button>
                </h2>
                <span>Saved recipe</span>
                <button
                  className="explore-button"
                  type="button"
                  onClick={() => onExplore(meal)}
                >
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorite