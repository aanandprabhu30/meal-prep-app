import { TrendingUp, Target, Flame, Activity } from 'lucide-react'
import { mockUserProfile, mockMeals, mockRecipes } from '../data/mockData'

export default function Dashboard() {
  const today = new Date().toISOString().split('T')[0]
  const todaysMeals = mockMeals.filter(m => m.date === today)
  const todaysRecipes = todaysMeals.map(meal =>
    mockRecipes.find(r => r.id === meal.recipeId)!
  )

  const consumedCalories = todaysRecipes.reduce((sum, recipe) => sum + recipe.calories, 0)
  const consumedProtein = todaysRecipes.reduce((sum, recipe) => sum + recipe.protein, 0)
  const consumedCarbs = todaysRecipes.reduce((sum, recipe) => sum + recipe.carbs, 0)
  const consumedFats = todaysRecipes.reduce((sum, recipe) => sum + recipe.fats, 0)

  const stats = [
    {
      label: 'Calories',
      current: consumedCalories,
      target: mockUserProfile.targetCalories,
      icon: Flame,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      label: 'Protein',
      current: consumedProtein,
      target: mockUserProfile.targetProtein,
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Carbs',
      current: consumedCarbs,
      target: mockUserProfile.targetCarbs,
      icon: Activity,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      label: 'Fats',
      current: consumedFats,
      target: mockUserProfile.targetFats,
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {mockUserProfile.name}!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          const percentage = (stat.current / stat.target) * 100

          return (
            <div key={stat.label} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <span className="text-sm text-gray-500">{percentage.toFixed(0)}%</span>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.label}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-800">{stat.current}</span>
                <span className="text-sm text-gray-500">/ {stat.target}{stat.label === 'Calories' ? '' : 'g'}</span>
              </div>
              <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${stat.bgColor.replace('100', '500')}`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Today's Meals */}
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800">Today's Meals</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {todaysMeals.map((meal) => {
              const recipe = mockRecipes.find(r => r.id === meal.recipeId)!
              return (
                <div
                  key={meal.id}
                  onClick={() => alert(`${recipe.name}\n\nIngredients:\n${recipe.ingredients.join('\n')}\n\nInstructions:\n${recipe.instructions.map((inst, i) => `${i + 1}. ${inst}`).join('\n')}`)}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors border border-transparent hover:border-indigo-200"
                >
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-indigo-600 bg-indigo-100 px-2 py-1 rounded">
                        {meal.mealType}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-800">{recipe.name}</h3>
                    <div className="flex gap-4 mt-2 text-sm text-gray-600">
                      <span>{recipe.calories} cal</span>
                      <span>P: {recipe.protein}g</span>
                      <span>C: {recipe.carbs}g</span>
                      <span>F: {recipe.fats}g</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Weekly Progress</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Meals Logged</span>
              <span className="font-semibold text-gray-800">18/21</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Avg. Daily Calories</span>
              <span className="font-semibold text-gray-800">2,350</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Days on Track</span>
              <span className="font-semibold text-gray-800">5/7</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Your Goal</h3>
          <div className="flex items-center gap-4">
            <div className="p-4 bg-indigo-100 rounded-lg">
              <Target className="w-8 h-8 text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{mockUserProfile.goal}</p>
              <p className="text-gray-600 text-sm mt-1">Activity: {mockUserProfile.activityLevel}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
