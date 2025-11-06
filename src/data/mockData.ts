export interface Recipe {
  id: string
  name: string
  image: string
  calories: number
  protein: number
  carbs: number
  fats: number
  cookTime: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  category: string
  ingredients: string[]
  instructions: string[]
}

export interface Meal {
  id: string
  recipeId: string
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack'
  date: string
}

export interface UserProfile {
  name: string
  age: number
  weight: number
  height: number
  goal: 'Weight Loss' | 'Muscle Gain' | 'Maintenance'
  activityLevel: 'Sedentary' | 'Light' | 'Moderate' | 'Very Active' | 'Extra Active'
  targetCalories: number
  targetProtein: number
  targetCarbs: number
  targetFats: number
}

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Grilled Chicken Breast with Quinoa',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400',
    calories: 450,
    protein: 45,
    carbs: 38,
    fats: 12,
    cookTime: 25,
    difficulty: 'Easy',
    category: 'High Protein',
    ingredients: [
      '200g chicken breast',
      '1 cup quinoa',
      '2 cups chicken broth',
      '1 tbsp olive oil',
      'Salt and pepper to taste',
      'Fresh herbs'
    ],
    instructions: [
      'Season chicken breast with salt, pepper, and herbs',
      'Grill chicken for 6-7 minutes per side',
      'Cook quinoa in chicken broth according to package directions',
      'Serve chicken over quinoa'
    ]
  },
  {
    id: '2',
    name: 'Greek Yogurt Protein Bowl',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
    calories: 320,
    protein: 25,
    carbs: 42,
    fats: 8,
    cookTime: 5,
    difficulty: 'Easy',
    category: 'Breakfast',
    ingredients: [
      '1 cup Greek yogurt',
      '1/2 cup granola',
      '1 banana',
      '1/4 cup blueberries',
      '1 tbsp honey',
      '1 tbsp almonds'
    ],
    instructions: [
      'Add Greek yogurt to bowl',
      'Top with granola and sliced banana',
      'Add blueberries and almonds',
      'Drizzle with honey'
    ]
  },
  {
    id: '3',
    name: 'Salmon with Sweet Potato',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
    calories: 520,
    protein: 38,
    carbs: 45,
    fats: 18,
    cookTime: 30,
    difficulty: 'Medium',
    category: 'High Protein',
    ingredients: [
      '200g salmon fillet',
      '1 large sweet potato',
      '2 cups broccoli',
      '1 tbsp olive oil',
      'Lemon',
      'Garlic powder'
    ],
    instructions: [
      'Preheat oven to 400°F',
      'Cut sweet potato into cubes and toss with olive oil',
      'Season salmon with garlic powder and lemon',
      'Bake salmon and sweet potato for 20 minutes',
      'Steam broccoli for last 5 minutes'
    ]
  },
  {
    id: '4',
    name: 'Turkey and Veggie Stir Fry',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400',
    calories: 380,
    protein: 35,
    carbs: 28,
    fats: 14,
    cookTime: 20,
    difficulty: 'Easy',
    category: 'Low Carb',
    ingredients: [
      '200g ground turkey',
      '2 cups mixed vegetables',
      '2 tbsp soy sauce',
      '1 tbsp sesame oil',
      'Ginger and garlic',
      '1/2 cup brown rice'
    ],
    instructions: [
      'Cook brown rice according to package',
      'Heat sesame oil in wok',
      'Cook ground turkey until browned',
      'Add vegetables, ginger, and garlic',
      'Stir fry for 5-7 minutes, add soy sauce',
      'Serve over rice'
    ]
  },
  {
    id: '5',
    name: 'Protein Pancakes',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400',
    calories: 350,
    protein: 28,
    carbs: 45,
    fats: 6,
    cookTime: 15,
    difficulty: 'Easy',
    category: 'Breakfast',
    ingredients: [
      '1 scoop protein powder',
      '2 eggs',
      '1/2 cup oats',
      '1/2 cup milk',
      '1 tsp baking powder',
      'Berries for topping'
    ],
    instructions: [
      'Blend all ingredients except berries',
      'Heat non-stick pan over medium heat',
      'Pour batter to form pancakes',
      'Cook 2-3 minutes per side',
      'Top with fresh berries'
    ]
  },
  {
    id: '6',
    name: 'Beef and Broccoli Bowl',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
    calories: 480,
    protein: 42,
    carbs: 35,
    fats: 16,
    cookTime: 25,
    difficulty: 'Medium',
    category: 'High Protein',
    ingredients: [
      '200g lean beef',
      '3 cups broccoli',
      '1 cup rice',
      '3 tbsp teriyaki sauce',
      'Garlic and ginger',
      'Sesame seeds'
    ],
    instructions: [
      'Cook rice according to package',
      'Slice beef thinly',
      'Stir fry beef with garlic and ginger',
      'Add broccoli and teriyaki sauce',
      'Cook until broccoli is tender',
      'Serve over rice with sesame seeds'
    ]
  },
  {
    id: '7',
    name: 'Tuna Salad Wrap',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400',
    calories: 320,
    protein: 30,
    carbs: 28,
    fats: 10,
    cookTime: 10,
    difficulty: 'Easy',
    category: 'Low Carb',
    ingredients: [
      '1 can tuna',
      '2 tbsp Greek yogurt',
      '1 whole wheat wrap',
      'Lettuce',
      'Tomato',
      'Cucumber'
    ],
    instructions: [
      'Mix tuna with Greek yogurt',
      'Lay out wrap and add lettuce',
      'Add tuna mixture',
      'Top with sliced tomato and cucumber',
      'Roll up wrap tightly'
    ]
  },
  {
    id: '8',
    name: 'Veggie Omelette',
    image: 'https://images.unsplash.com/photo-1546069901-eacef0df6022?w=400',
    calories: 280,
    protein: 22,
    carbs: 12,
    fats: 16,
    cookTime: 12,
    difficulty: 'Easy',
    category: 'Breakfast',
    ingredients: [
      '3 eggs',
      '1/4 cup bell peppers',
      '1/4 cup spinach',
      '1/4 cup mushrooms',
      '2 tbsp cheese',
      'Salt and pepper'
    ],
    instructions: [
      'Beat eggs with salt and pepper',
      'Heat pan with cooking spray',
      'Pour eggs into pan',
      'Add vegetables to one half',
      'Sprinkle cheese on top',
      'Fold omelette and serve'
    ]
  }
]

export const mockUserProfile: UserProfile = {
  name: 'Alex Johnson',
  age: 28,
  weight: 75,
  height: 175,
  goal: 'Muscle Gain',
  activityLevel: 'Moderate',
  targetCalories: 2400,
  targetProtein: 180,
  targetCarbs: 240,
  targetFats: 80
}

// Get today's date in YYYY-MM-DD format
const today = new Date().toISOString().split('T')[0]

export const mockMeals: Meal[] = [
  {
    id: 'm1',
    recipeId: '5',
    mealType: 'Breakfast',
    date: today
  },
  {
    id: 'm2',
    recipeId: '1',
    mealType: 'Lunch',
    date: today
  },
  {
    id: 'm3',
    recipeId: '3',
    mealType: 'Dinner',
    date: today
  }
]
