import { useEffect } from "react"
import { useStore } from "../store"

const Meals = () => {

  const {meals,searchQuery,setMeals,setSearchQuery}=  useStore()

  useEffect(()=>{
    const fetchMeals = async () => {
  try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`)
      const data = await response.json();
      setMeals(data.meals);
    } catch (error) {
        console.log("error",error)
    }
    }
   fetchMeals();
  },[setMeals])

    const filteredMeals = meals.filter((meal)=>
        meal.strMeal.toLowerCase().includes(searchQuery.toLowerCase())
    )
  return (
    <div className="mi-h-screen flex flex-col items-center justify-center
    p-8 bg-gray-200">
        <h1 className="text-4xl font-bold text-teal-700">Seafood Recipe</h1>
    
        <input type="text"
        className="border border-teal-400 rounded-lg p-3 mb-8w-96 text-center
        focus:outline-none focus:ring-2 focus:ring-teal-400"
        placeholder="Search for meals" 
        value={searchQuery} onChange={(e)=>{
            setSearchQuery(e.target.value)
        }}/>

        <div>
           
           {
            filteredMeals.length >0 ?(
                filteredMeals.map(meal=> (
                    <div key={meal.idMeal} className="bg-white p-4 rounded-lg flex flex-col
                    items-center shadow-md">
                        <img src={meal.strMealThumb} alt={meal.strMeal} 
                        className="w-full h-48 object-cover rounded-t-lg mb-4"/>

                        <h2 className="text-xl font-semibold text-teal-700 mb-2">{meal.strMeal}</h2>
                        <p className="text-gray-600 text-sm"> Delicious seafood meal.</p>
                    </div>
                ))
            ) : (
                <p>No meals found</p>
            )
           }
        </div>
    </div>
  )
}

export default Meals