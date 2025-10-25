import { useState } from 'react'
import { User, Target, Activity, Save } from 'lucide-react'
import { mockUserProfile } from '../data/mockData'

export default function Profile() {
  const [profile, setProfile] = useState(mockUserProfile)
  const [isEditing, setIsEditing] = useState(false)

  const handleSave = () => {
    setIsEditing(false)
    // In a real app, this would save to backend
    alert('Profile saved successfully!')
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
        <p className="text-gray-600 mt-2">Manage your fitness profile and goals</p>
      </div>

      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center">
            <User className="w-12 h-12 text-indigo-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
            <p className="text-gray-600 mt-1">
              {profile.age} years old • {profile.activityLevel}
            </p>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {/* Basic Info */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-indigo-600" />
          Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            {isEditing ? (
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <p className="text-gray-800">{profile.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
            {isEditing ? (
              <input
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <p className="text-gray-800">{profile.age} years</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
            {isEditing ? (
              <input
                type="number"
                value={profile.weight}
                onChange={(e) => setProfile({ ...profile, weight: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <p className="text-gray-800">{profile.weight} kg</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
            {isEditing ? (
              <input
                type="number"
                value={profile.height}
                onChange={(e) => setProfile({ ...profile, height: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <p className="text-gray-800">{profile.height} cm</p>
            )}
          </div>
        </div>
      </div>

      {/* Fitness Goals */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-indigo-600" />
          Fitness Goals
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Goal</label>
            {isEditing ? (
              <select
                value={profile.goal}
                onChange={(e) => setProfile({ ...profile, goal: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Weight Loss">Weight Loss</option>
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            ) : (
              <p className="text-gray-800">{profile.goal}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
            {isEditing ? (
              <select
                value={profile.activityLevel}
                onChange={(e) => setProfile({ ...profile, activityLevel: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Sedentary">Sedentary</option>
                <option value="Light">Light</option>
                <option value="Moderate">Moderate</option>
                <option value="Very Active">Very Active</option>
                <option value="Extra Active">Extra Active</option>
              </select>
            ) : (
              <p className="text-gray-800">{profile.activityLevel}</p>
            )}
          </div>
        </div>
      </div>

      {/* Nutrition Targets */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-600" />
          Daily Nutrition Targets
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Calories</label>
            {isEditing ? (
              <input
                type="number"
                value={profile.targetCalories}
                onChange={(e) => setProfile({ ...profile, targetCalories: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <p className="text-2xl font-bold text-orange-600">{profile.targetCalories}</p>
            )}
            <p className="text-sm text-gray-500 mt-1">kcal</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Protein</label>
            {isEditing ? (
              <input
                type="number"
                value={profile.targetProtein}
                onChange={(e) => setProfile({ ...profile, targetProtein: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <p className="text-2xl font-bold text-blue-600">{profile.targetProtein}</p>
            )}
            <p className="text-sm text-gray-500 mt-1">grams</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Carbs</label>
            {isEditing ? (
              <input
                type="number"
                value={profile.targetCarbs}
                onChange={(e) => setProfile({ ...profile, targetCarbs: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <p className="text-2xl font-bold text-green-600">{profile.targetCarbs}</p>
            )}
            <p className="text-sm text-gray-500 mt-1">grams</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fats</label>
            {isEditing ? (
              <input
                type="number"
                value={profile.targetFats}
                onChange={(e) => setProfile({ ...profile, targetFats: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <p className="text-2xl font-bold text-purple-600">{profile.targetFats}</p>
            )}
            <p className="text-sm text-gray-500 mt-1">grams</p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      {isEditing && (
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            <Save className="w-5 h-5" />
            Save Changes
          </button>
        </div>
      )}

      {/* BMI Calculator */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow p-6 text-white">
        <h3 className="text-lg font-bold mb-2">Your BMI</h3>
        <p className="text-4xl font-bold mb-2">
          {(profile.weight / Math.pow(profile.height / 100, 2)).toFixed(1)}
        </p>
        <p className="text-indigo-100">
          {(profile.weight / Math.pow(profile.height / 100, 2)) < 18.5
            ? 'Underweight'
            : (profile.weight / Math.pow(profile.height / 100, 2)) < 25
            ? 'Normal weight'
            : (profile.weight / Math.pow(profile.height / 100, 2)) < 30
            ? 'Overweight'
            : 'Obese'}
        </p>
      </div>
    </div>
  )
}
