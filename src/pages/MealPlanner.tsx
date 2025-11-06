import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { mockMeals, mockRecipes } from '../data/mockData'

export default function MealPlanner() {
  const [currentWeek, setCurrentWeek] = useState(0)

  const getWeekDays = (weekOffset: number) => {
    const days = []
    const today = new Date()
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - today.getDay() + weekOffset * 7)

    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek)
      day.setDate(startOfWeek.getDate() + i)
      days.push(day)
    }
    return days
  }

  const weekDays = getWeekDays(currentWeek)
  const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack']

  const getMealForSlot = (date: Date, mealType: string) => {
    const dateStr = date.toISOString().split('T')[0]
    const meal = mockMeals.find(m => m.date === dateStr && m.mealType === mealType)
    if (meal) {
      return mockRecipes.find(r => r.id === meal.recipeId)
    }
    return null
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Meal Planner</h1>
        <p className="text-gray-600 mt-2">Plan your weekly meals</p>
      </div>

      {/* Week Navigator */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentWeek(currentWeek - 1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-800">
              {weekDays[0].toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} -{' '}
              {weekDays[6].toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {currentWeek === 0 ? 'This week' : currentWeek > 0 ? `${currentWeek} week(s) ahead` : `${Math.abs(currentWeek)} week(s) ago`}
            </p>
          </div>
          <button
            onClick={() => setCurrentWeek(currentWeek + 1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Meal Grid */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-4 font-semibold text-gray-700 w-32">Meal</th>
              {weekDays.map((day) => (
                <th key={day.toISOString()} className="text-center p-4 font-semibold text-gray-700">
                  <div>{day.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                  <div className="text-sm font-normal text-gray-500">
                    {day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mealTypes.map((mealType) => (
              <tr key={mealType} className="border-b last:border-b-0">
                <td className="p-4 font-medium text-gray-700 bg-gray-50">{mealType}</td>
                {weekDays.map((day) => {
                  const recipe = getMealForSlot(day, mealType)
                  return (
                    <td key={day.toISOString()} className="p-2">
                      {recipe ? (
                        <div
                          onClick={() => {
                            if (confirm(`Remove "${recipe.name}" from ${mealType} on ${day.toLocaleDateString()}?`)) {
                              alert('In a real app, this would remove the meal from the plan.')
                            }
                          }}
                          className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 min-w-[180px] cursor-pointer hover:bg-indigo-100 hover:border-indigo-300 transition-colors"
                        >
                          <div className="flex items-start gap-2">
                            <img
                              src={recipe.image}
                              alt={recipe.name}
                              className="w-12 h-12 rounded object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-sm text-gray-800 truncate">
                                {recipe.name}
                              </h4>
                              <p className="text-xs text-gray-600 mt-1">{recipe.calories} cal</p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => alert(`Add meal for ${mealType} on ${day.toLocaleDateString()}\n\nIn a real app, this would open a dialog to select a recipe.`)}
                          className="w-full min-w-[180px] h-20 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition-colors flex items-center justify-center group"
                        >
                          <Plus className="w-5 h-5 text-gray-400 group-hover:text-indigo-600" />
                        </button>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="mt-6 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Weekly Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-600">Total Meals Planned</p>
            <p className="text-2xl font-bold text-gray-800">3</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Avg. Daily Calories</p>
            <p className="text-2xl font-bold text-gray-800">1,350</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Protein</p>
            <p className="text-2xl font-bold text-gray-800">121g</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Meals Remaining</p>
            <p className="text-2xl font-bold text-gray-800">25</p>
          </div>
        </div>
      </div>
    </div>
  )
}
