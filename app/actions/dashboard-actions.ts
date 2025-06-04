"use server"

import { getIngredients, getRecipes, getIngredientsCount } from "../../lib/database"

export async function getDashboardStats() {
  try {
    const [recipes, ingredientCount] = await Promise.all([getRecipes(), getIngredientsCount()])

    return {
      activeRecipes: recipes.length,
      totalIngredients: ingredientCount,
      totalDeclarations: 0, // Wird später implementiert
      pendingAnalyses: 0, // Wird später implementiert
      recipeGrowth: 0, // Wird später implementiert
    }
  } catch (error) {
    console.error("Fehler beim Laden der Dashboard-Statistiken:", error)
    return {
      activeRecipes: 0,
      totalIngredients: 0,
      totalDeclarations: 0,
      pendingAnalyses: 0,
      recipeGrowth: 0,
    }
  }
}

export async function getRecentActivity() {
  try {
    const [recipes, ingredients] = await Promise.all([getRecipes(), getIngredients()])

    return {
      recentRecipes: recipes.slice(0, 5).map((recipe) => ({
        name: recipe.name,
        created_at: recipe.created_at,
        status: recipe.status,
      })),
      recentIngredients: ingredients.slice(0, 5).map((ingredient) => ({
        name: ingredient.name,
        created_at: ingredient.created_at,
        category: ingredient.category,
      })),
    }
  } catch (error) {
    console.error("Fehler beim Laden der letzten Aktivitäten:", error)
    return {
      recentRecipes: [],
      recentIngredients: [],
    }
  }
}
