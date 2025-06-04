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
 * Verbesserte Auto-Optimierung: Passt NUR die Zutat mit dem höchsten Anteil an
 */
export function autoOptimizeRecipe(ingredients: Ingredient[], targetQuantity = 100): Ingredient[] {
  // Filtere leere Zutaten heraus
  const validIngredients = ingredients.filter((ing) => ing.name.trim() !== "" && ing.quantity > 0)

  if (validIngredients.length === 0) {
    return ingredients
  }

  // Berechne die aktuelle Gesamtmenge
  const currentTotal = validIngredients.reduce((sum, ing) => sum + ing.quantity, 0)

  // Wenn bereits bei Zielwert, keine Änderung nötig
  if (Math.abs(currentTotal - targetQuantity) < 0.01) {
    return ingredients
  }

  // Finde die Zutat mit dem höchsten Anteil (nur unter den gültigen Zutaten)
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

/**
 * Neue Funktion: Konvertiert Gramm-Eingaben zu Prozent-Anzeige
 * Behält die ursprünglichen Gramm-Werte bei, berechnet aber Prozent-Anteile
 */
export function convertGramsToPercentageDisplay(ingredients: Ingredient[]): {
  original: Ingredient[]
  percentage: Ingredient[]
  totalGrams: number
} {
  // Filtere nur Zutaten mit Gramm-Einheit und gültigen Mengen
  const gramIngredients = ingredients.filter((ing) => ing.unit === "g" && ing.quantity > 0 && ing.name.trim() !== "")

  const totalGrams = gramIngredients.reduce((sum, ing) => sum + ing.quantity, 0)

  if (totalGrams === 0) {
    return {
      original: ingredients,
      percentage: ingredients,
      totalGrams: 0,
    }
  }

  // Berechne Prozent-Anteile
  const percentageIngredients = ingredients.map((ingredient) => {
    if (ingredient.unit === "g" && ingredient.quantity > 0 && ingredient.name.trim() !== "") {
      const percentage = Math.round((ingredient.quantity / totalGrams) * 100 * 100) / 100
      return {
        ...ingredient,
        quantity: percentage,
        unit: "%",
      }
    }
    return ingredient
  })

  return {
    original: ingredients,
    percentage: percentageIngredients,
    totalGrams: totalGrams,
  }
}

/**
 * Rohstoff-Datenbank für Ergänzungsfuttermittel
 */
export const rawMaterialsDatabase = [
  // Proteine
  { id: "1", name: "Lammprotein (getrocknet)", category: "Proteine" },
  { id: "2", name: "Hühnerprotein (getrocknet)", category: "Proteine" },
  { id: "3", name: "Fischprotein (getrocknet)", category: "Proteine" },
  { id: "4", name: "Kollagenhydrolisat", category: "Proteine" },
  { id: "5", name: "Hefehydrolisat", category: "Proteine" },

  // Kohlenhydrate
  { id: "6", name: "Süßkartoffel (getrocknet)", category: "Kohlenhydrate" },
  { id: "7", name: "Kartoffel (getrocknet)", category: "Kohlenhydrate" },
  { id: "8", name: "Reis (getrocknet)", category: "Kohlenhydrate" },
  { id: "9", name: "Hafer (getrocknet)", category: "Kohlenhydrate" },

  // Wirkstoffe Gelenke
  { id: "10", name: "Glucosamin", category: "Wirkstoffe" },
  { id: "11", name: "Chondroitin", category: "Wirkstoffe" },
  { id: "12", name: "Methylsulfonylmethan (MSM)", category: "Wirkstoffe" },
  { id: "13", name: "Hyaluronsäure", category: "Wirkstoffe" },

  // Kräuter & Pflanzen
  { id: "14", name: "Kurkuma (getrocknet)", category: "Kräuter" },
  { id: "15", name: "Weidenrinde", category: "Kräuter" },
  { id: "16", name: "Teufelskralle", category: "Kräuter" },
  { id: "17", name: "Ingwer (getrocknet)", category: "Kräuter" },
  { id: "18", name: "Grünlippmuschel", category: "Kräuter" },
  { id: "19", name: "Hanfmehl", category: "Kräuter" },

  // Vitamine & Mineralien
  { id: "20", name: "Calciumcarbonat", category: "Mineralien" },
  { id: "21", name: "Magnesiumoxid", category: "Mineralien" },
  { id: "22", name: "Zinkoxid", category: "Mineralien" },
  { id: "23", name: "Vitamin E", category: "Vitamine" },
  { id: "24", name: "Vitamin C", category: "Vitamine" },
  { id: "25", name: "Biotin", category: "Vitamine" },

  // Träger & Bindemittel
  { id: "26", name: "Pflanzliches Glycerin", category: "Träger" },
  { id: "27", name: "Mikrokristalline Cellulose", category: "Träger" },
  { id: "28", name: "Magnesiumstearat", category: "Träger" },
  { id: "29", name: "Siliciumdioxid", category: "Träger" },

  // Darmgesundheit
  { id: "30", name: "Flohsamenschalen", category: "Darmgesundheit" },
  { id: "31", name: "Inulin", category: "Darmgesundheit" },
  { id: "32", name: "Lactobacillus acidophilus", category: "Probiotika" },
  { id: "33", name: "Bifidobacterium bifidum", category: "Probiotika" },

  // Fellgesundheit
  { id: "34", name: "Omega-3-Fettsäuren", category: "Fellgesundheit" },
  { id: "35", name: "Lachsöl", category: "Fellgesundheit" },
  { id: "36", name: "Leinsamenöl", category: "Fellgesundheit" },
  { id: "37", name: "Bierhefe", category: "Fellgesundheit" },
]

/**
 * Filtert Rohstoffe nach Kategorie
 */
export function getRawMaterialsByCategory(category?: string) {
  if (!category) return rawMaterialsDatabase
  return rawMaterialsDatabase.filter((material) => material.category === category)
}

/**
 * Sucht Rohstoffe nach Name
 */
export function searchRawMaterials(searchTerm: string) {
  if (!searchTerm) return rawMaterialsDatabase
  return rawMaterialsDatabase.filter((material) => material.name.toLowerCase().includes(searchTerm.toLowerCase()))
}

/**
 * Gibt alle verfügbaren Kategorien zurück
 */
export function getRawMaterialCategories() {
  const categories = [...new Set(rawMaterialsDatabase.map((material) => material.category))]
  return categories.sort()
}
