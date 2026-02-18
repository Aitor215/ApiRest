export interface Recipe {
  id: number;
  name: string;
  cuisine: string;
  difficulty: string;
  caloriesPerServing: number;
  image: string;
  rating: number;
  reviewCount: number;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  mealType: string[];
}

export interface RecipeResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}