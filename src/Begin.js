// import React from 'react'

// const Begin = () => {
//     const [myrecipies, setmyrecipies] = useState([]);

//   useEffect(() => {
//     fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
//       .then((res) => res.json())
//       .then((data) => setmyrecipies(data.meals ?? []));
//   }, []);
//   return (
//     <div>
//         <div className="recipe-list">
//         {myrecipies.map((recipie) => (
//           <div className="recipe-card" key={recipie.idMeal}>
//             <div>{recipie.idMeal}</div>
//             <img src={recipie.strMealThumb} alt={recipie.strMeal} />
//             <div>{recipie.strMeal}</div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default Begin