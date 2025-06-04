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

/**
 * Auto-Optimierung: Passt die Zutat mit dem höchsten Anteil an, um auf 100% zu kommen
 */
export function autoOptimizeRecipe(ingredients: Ingredient[], targetQuantity = 100): Ingredient[] {
  // Filtere leere Zutaten heraus
  const validIngredients = ingredients.filter((ing) => ing.name.trim() !== "" && ing.quantity > 0)

  if (validIngredients.length === 0) {
    return ingredients
  }

  // Berechne die aktuelle Gesamtmenge
  const currentTotal = validIngredients.reduce((sum, ing) => sum + ing.quantity, 0)

  // Wenn bereits bei 100%, keine Änderung nötig
  if (Math.abs(currentTotal - targetQuantity) < 0.01) {
    return ingredients
  }

  // Finde die Zutat mit dem höchsten Anteil
  const maxIngredient = validIngredients.reduce((max, current) => (current.quantity > max.quantity ? current : max))

  // Berechne die benötigte Anpassung
  const adjustment = targetQuantity - currentTotal

  // Erstelle eine neue Liste mit der angepassten Zutat
  const optimizedIngredients = ingredients.map((ingredient) => {
    if (ingredient.id === maxIngredient.id) {
      const newQuantity = Math.max(0, ingredient.quantity + adjustment)
      return {
        ...ingredient,
        quantity: Math.round(newQuantity * 100) / 100, // Runde auf 2 Dezimalstellen
      }
    }
    return ingredient
  })

  return optimizedIngredients
}

/**
 * Berechnet den Gesamtanteil aller Zutaten in Prozent
 */
export function calculateTotalPercentage(ingredients: Ingredient[]): number {
  const total = ingredients.reduce((sum, ing) => sum + (ing.quantity || 0), 0)
  return Math.round(total * 100) / 100
}

/**
 * Konvertiert Mengen in Prozentanteile basierend auf Gesamtmenge
 */
export function convertToPercentages(ingredients: Ingredient[]): Ingredient[] {
  const total = ingredients.reduce((sum, ing) => sum + (ing.quantity || 0), 0)

  if (total === 0) return ingredients

  return ingredients.map((ingredient) => ({
    ...ingredient,
    quantity: Math.round((ingredient.quantity / total) * 100 * 100) / 100,
  }))
}
