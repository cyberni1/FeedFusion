import type { Recipe } from "@/types/recipe"

interface Ingredient {
  id: string
  name: string
  quantity: number
  unit: string
}

/**
 * Berechnet eine Rezeptur basierend auf den Zutaten und der Zielmenge
 */
export function calculateRecipe(ingredients: Ingredient[], targetQuantity: number, recipeName: string): Recipe {
  // Berechne die Gesamtmenge der Zutaten
  const totalQuantity = ingredients.reduce((sum, ingredient) => sum + ingredient.quantity, 0)

  // Wenn die Gesamtmenge 0 ist, gib die Originalzutaten zurück
  if (totalQuantity === 0) {
    return {
      id: crypto.randomUUID(),
      name: recipeName,
      ingredients,
      targetQuantity,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  }

  // Berechne den Skalierungsfaktor
  const scaleFactor = targetQuantity / totalQuantity

  // Skaliere die Zutaten
  const scaledIngredients = ingredients.map((ingredient) => ({
    ...ingredient,
    quantity: Math.round(ingredient.quantity * scaleFactor * 100) / 100, // Runde auf 2 Dezimalstellen
  }))

  return {
    id: crypto.randomUUID(),
    name: recipeName,
    ingredients: scaledIngredients,
    targetQuantity,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

/**
 * Berechnet die Nährwerte einer Rezeptur
 */
export function calculateNutrition(recipe: Recipe, nutritionData: Record<string, any>) {
  // Implementierung der Nährwertberechnung
  // Diese Funktion würde die Nährwerte basierend auf den Zutaten und deren Mengen berechnen
  return {
    protein: 0,
    fat: 0,
    carbs: 0,
    fiber: 0,
    energy: 0,
  }
}
