import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [food, setFood] = useState([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://api.freeapi.app/api/v1/public/meals");
        const data = await response.json();
        setFood(data.data.data)
      } catch (error) {
        console.error("Error fetching users:", error);

      } finally {
        setLoading(false);

      }
    }
    fetchData()
  }, [])

  if (loading) return <h2>Loading...</h2>;

  return (
    <>
    <h1 style={{textAlign:"center"}}>Food Listing</h1>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px", padding: "20px" }}>
        {
          food.map((meal) => (
            <div key={meal.id} style={{ backgroundColor: "#444", padding: "40px", borderRadius: "8px", textAlign: "center", border: "2px solid white", }}>
              <h2>{meal.strMeal}</h2>
              <img src={meal.strMealThumb} alt="" style={{ width: "auto", height: "150px", borderRadius: "50%" }} />

              <p><b>Category:</b> {meal.strCategory}</p>

              <p style={{textAlign:"left"}}><b> Making Process:</b> {meal.strInstructions}</p>

              <p style={{textAlign:"left"}}><b>Ingredients</b></p>

              <ul style={{textAlign:"left"}}>
                {Array.from({ length: 20 }, (_, i) => {
                  const ingredient = meal[`strIngredient${i + 1}`];
                  const measure = meal[`strMeasure${i + 1}`];
                  
                  if (!ingredient || ingredient.trim() === "") return null;
                  
                  return (
                    <li key={i}>
                      {measure} {ingredient}
                    </li>
                  );
                })}
              </ul>

                <p style={{textAlign:"left"}}><b> Youtube Link </b> <a style={{color:"red"}} href={meal.strYoutube}>Click here</a></p>

            </div>
          ))
        }
      </div>
    </>
  )
}

export default App
