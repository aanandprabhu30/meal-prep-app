import { useState } from 'react'
import { Calendar, Plus, Trash2 } from 'lucide-react'
import { mockMeals, mockRecipes } from '../data/mockData'

export default function MealTracking() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  const todaysMeals = mockMeals.filter((meal) => meal.date === selectedDate)
  const todaysRecipes = todaysMeals.map((meal) =>
    mockRecipes.find((r) => r.id === meal.recipeId)!
  )

  const totalNutrition = todaysRecipes.reduce(
    (acc, recipe) => ({
      calories: acc.calories + recipe.calories,
      protein: acc.protein + recipe.protein,
      carbs: acc.carbs + recipe.carbs,
      fats: acc.fats + recipe.fats,
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  )

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Meal Tracking</h1>
        <p className="text-gray-600 mt-2">Track your daily food intake</p>
      </div>

      {/* Date Selector */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center gap-4">
          <Calendar className="w-6 h-6 text-indigo-600" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={() => setSelectedDate(new Date().toISOString().split('T')[0])}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            Today
          </button>
        </div>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600 mb-2">Total Calories</h3>
          <p className="text-3xl font-bold text-orange-600">{totalNutrition.calories}</p>
          <p className="text-sm text-gray-500 mt-1">kcal</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600 mb-2">Protein</h3>
          <p className="text-3xl font-bold text-blue-600">{totalNutrition.protein}</p>
          <p className="text-sm text-gray-500 mt-1">grams</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600 mb-2">Carbs</h3>
          <p className="text-3xl font-bold text-green-600">{totalNutrition.carbs}</p>
          <p className="text-sm text-gray-500 mt-1">grams</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600 mb-2">Fats</h3>
          <p className="text-3xl font-bold text-purple-600">{totalNutrition.fats}</p>
          <p className="text-sm text-gray-500 mt-1">grams</p>
        </div>
      </div>

      {/* Meal Log */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Logged Meals</h2>
          <button
            onClick={() => alert('Add meal functionality - This would open a modal to select a recipe and meal type')}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Meal
          </button>
        </div>

        <div className="p-6">
          {todaysMeals.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No meals logged for this date</p>
              <button
                onClick={() => alert('Add meal functionality - This would open a modal to select a recipe and meal type')}
                className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Add Your First Meal
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {todaysMeals.map((meal) => {
                const recipe = mockRecipes.find((r) => r.id === meal.recipeId)!
                return (
                  <div
                    key={meal.id}
                    className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors"
                  >
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-24 h-24 rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-indigo-600 bg-indigo-100 px-2 py-1 rounded">
                          {meal.mealType}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(meal.date).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">{recipe.name}</h3>

                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Calories</p>
                          <p className="font-semibold text-orange-600">{recipe.calories}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Protein</p>
                          <p className="font-semibold text-blue-600">{recipe.protein}g</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Carbs</p>
                          <p className="font-semibold text-green-600">{recipe.carbs}g</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Fats</p>
                          <p className="font-semibold text-purple-600">{recipe.fats}g</p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (confirm(`Delete ${recipe.name}?`)) {
                          alert('Delete functionality - In a real app, this would remove the meal from the database')
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      aria-label="Delete meal"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Quick Add */}
      <div className="mt-6 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Add</h3>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search food database..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={() => alert('Search functionality - This would search a food database and allow adding custom foods')}
            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  )
}
