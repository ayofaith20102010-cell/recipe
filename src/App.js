import "./App.css";
import { Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import Favorite from "./Favorite";
import Recipie from "./Recipie";
import Nigeria from "./Nigeria";
import Southeast from "./Southeast";
import Southsouth from "./Southsouth";
import Southwest from "./Southwest";
import {
  FaFacebookF,
  FaHeart,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { MdArrowForwardIos } from "react-icons/md";
import { useState, useEffect } from "react";
import Soup from "./Soup";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [favourite, setfavourite] = useState(() => {
    const savedFavourites = localStorage.getItem("favourite");
    return savedFavourites ? JSON.parse(savedFavourites) : [];
  });

  useEffect(() => {
    fetch(process.env.REACT_APP_FOOD_API_URL)
      .then((res) => res.json())
      .then((data) => setRecipes(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("favourite", JSON.stringify(favourite));
  }, [favourite]);

  const location = useLocation();
  const isRecipesPage = location.pathname === "/";
  const matchingRecipes = recipes.filter((recipe) =>
    recipe.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleSearch = (event) => {
    event.preventDefault();
    setSearchTerm(searchInput.trim());
  };

  const handleFavourite = (id) => {
    const fav = recipes.find((meal) => meal.id === id);

    if (fav) {
      setfavourite((current) => {
        const alreadyAdded = current.some((meal) => meal.id === id);

        return alreadyAdded ? current : [...current, fav];
      });
    }
  };
  const [fav, setFav] = useState([]);

const handleDelete = (id) => {
  setfavourite((currentres) =>
    currentres.filter((meal) => meal.id !== id)
  );
};
  const images = [
  "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200",
];

const [slide, setSlide] = useState(0);
useEffect(() => {
  if (!isRecipesPage) return undefined;

  const timer = setInterval(() => {
    setSlide((current) => (current + 1) % images.length);
  }, 3000);

  return () => clearInterval(timer);
}, [isRecipesPage]);
const nigeriaRecipes = recipes.filter(
  (recipe) =>
    recipe.region === "nationwide" &&
    recipe.name?.toLowerCase().includes(searchTerm.toLowerCase())
);
const soupRecipes = recipes.filter(
  (recipe) =>
    recipe.region === "north" &&
    recipe.name?.toLowerCase().includes(searchTerm.toLowerCase())
);
const southeastRecipes = recipes.filter(
  (recipe) =>
    recipe.region === "south-east" &&
    recipe.name?.toLowerCase().includes(searchTerm.toLowerCase())
);
const southsouthRecipes = recipes.filter(
  (recipe) =>
    recipe.region === "south-south" &&
    recipe.name?.toLowerCase().includes(searchTerm.toLowerCase())
);
const southwestRecipes = recipes.filter(
  (recipe) =>
    recipe.region === "south-west" &&
    recipe.name?.toLowerCase().includes(searchTerm.toLowerCase())
);
const navigate = useNavigate();
const handleRegionFavourite = (id) => {
  handleFavourite(id);
  navigate("/Favorite");
};
const handleExplore = (recipe) => {
  navigate(`/Recipie/${recipe.id}`);
};
  return (
    <div className="App">
      <p>F &amp; Flavor</p>

      <form className="search-form" role="search" onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search recipes"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <nav>
        <Link to="/">home</Link>
        <Link to="/Recipie">recipie</Link>
        <Link to="/Favorite">favorite</Link>
      </nav>

      {isRecipesPage && (
        <div className="food-slider">
          <img src={images[slide]} alt="Food" />
          <button onClick={() => setSlide((slide + 1) % images.length)}>
            <MdArrowForwardIos />
          </button>
        </div>
      )}
       {/* <div className="food-banner">
  <img
    src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=85"
    alt="A table filled with fresh food"
  />
  <div className="banner-text">
    <span>FRESH IDEAS, EVERY DAY</span>
    <h1>Find your next favorite.</h1>
    <p>Explore recipes made for sharing.</p>
  </div>
</div> */}

         <nav>
        <Link to="/Nigeria">Nation Wide</Link>
        <Link to="/Soup">North</Link>
        <Link to="/South-east">south-east</Link>
        <Link to="/South-south">south-south</Link>
        <Link to="/South-west">south-west</Link>
      </nav>

      <Routes>
        <Route path="/" element={null} />
        <Route path="/Recipie" element={<Recipie recipes={recipes} />} />
        <Route path="/Recipie/:id" element={<Recipie recipes={recipes} />} />
        <Route
          path="/Favorite"
          element={
            <Favorite
              fav={favourite}
              onDelete={handleDelete}
              onExplore={handleExplore}
              searchTerm={searchTerm}
            />
          }
        />
        <Route
          path="/Nigeria"
          element={
            <Nigeria
              nig={nigeriaRecipes}
              favourite={favourite}
              onFavourite={handleRegionFavourite}
              onExplore={handleExplore}
            />
          }
        />
        <Route
          path="/Soup"
          element={
            <Soup
              soup={soupRecipes}
              favourite={favourite}
              onFavourite={handleRegionFavourite}
              onExplore={handleExplore}
            />
          }
        />
        <Route
          path="/south-east"
          element={
            <Southeast
              se={southeastRecipes}
              favourite={favourite}
              onFavourite={handleRegionFavourite}
              onExplore={handleExplore}
            />
          }
        />
        <Route
          path="/south-south"
          element={
            <Southsouth
              ss={southsouthRecipes}
              favourite={favourite}
              onFavourite={handleRegionFavourite}
              onExplore={handleExplore}
            />
          }
        />
        <Route
          path="/south-west"
          element={
            <Southwest
              sw={southwestRecipes}
              favourite={favourite}
              onFavourite={handleRegionFavourite}
              onExplore={handleExplore}
            />
          }
        />
      </Routes>

      {isRecipesPage && (
        <div className="recipe-list">
          {matchingRecipes.length === 0 ? (
            <p className="empty-search">No recipes match your search.</p>
          ) : matchingRecipes.map((recipe) => {
            const isFavourite = favourite.some(
              (meal) => meal.id === recipe.id
            );
            

            return (
              <div className="recipe-card" key={recipe.id}>
                <img
                  src={recipe.photo}
                  alt={recipe.name}
                />

                <div>
                  {recipe.name}{" "}
                  <FaHeart
                    className={isFavourite ? "heart is-favourite" : "heart"}
                    onClick={() => handleFavourite(recipe.id)}
                    style={{
                      cursor: "pointer",
                    }}
                  />
                </div>
              <button onClick={() => handleExplore(recipe)}>Explore</button>
              </div>
            );
          })}
        </div>
      )}

      <footer className="site-footer">
        <p className="footer-title">F &amp; Flavor</p>
        <p className="footer-tagline">
          Fresh ideas, favorite recipes, and a little flavor for every day.
        </p>
        <h2>Let’s stay connected</h2>
        <div className="footer-socials">
          <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
            <FaTiktok aria-hidden="true" />
            <span>TikTok</span>
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            <FaInstagram aria-hidden="true" />
            <span>Instagram</span>
          </a>
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
            <FaFacebookF aria-hidden="true" />
            <span>Facebook</span>
          </a>
          <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
            <FaYoutube aria-hidden="true" />
            <span>YouTube</span>
          </a>
        </div>
        <small>© {new Date().getFullYear()} F &amp; Flavor</small>
      </footer>
    </div>
  );
}

export default App;