import React from 'react'
import { FaHeart } from "react-icons/fa";

const Southsouth = ({ss, favourite, onFavourite, onExplore}) => {
  return (
    <div className="recipe-list">
      {ss.map((recipe) => {
        const isFavourite = favourite.some((meal) => meal.id === recipe.id);

        return (
          <div className="recipe-card" key={recipe.id}>
            <img src={recipe.photo} alt={recipe.name} />
            <div className="recipe-card-title">
              <h3>{recipe.name}</h3>
              <button
                className={`region-favorite-button${isFavourite ? " is-favourite" : ""}`}
                type="button"
                aria-label={`Save ${recipe.name} to favorites`}
                onClick={() => onFavourite(recipe.id)}
              >
                <FaHeart />
              </button>
            </div>
            <button type="button" onClick={() => onExplore(recipe)}>
              Explore
            </button>
          </div>
        );
      })}
    </div>
  )
}

export default Southsouth