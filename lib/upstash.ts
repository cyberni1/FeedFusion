import { Redis } from "@upstash/redis"

// Redis-Client mit expliziter Konfiguration
const redis = new Redis({
  url: process.env.KV_REST_API_URL || process.env.KV_URL || "",
  token: process.env.KV_REST_API_TOKEN || process.env.KV_REST_API_READ_ONLY_TOKEN || "",
})

// Typen
export interface Ingredient {
  id: number
  name: string
  category: string
  type: string
  protein: number
  fat: number
  fiber: number
  ash: number
  moisture: number
  energy: number
  price: number
  supplier: string
  status: string
  created_at: string
  updated_at: string
}

export interface Recipe {
  id: number
  name: string
  animal_type: string
  life_stage: string
  status: string
  version: string
  created_at: string
  updated_at: string
}

export interface RecipeIngredient {
  id: number
  recipe_id: number
  ingredient_id: number
  percentage: number
  ingredient?: Ingredient
}

export interface Declaration {
  id: number
  recipe_id: number
  product_name: string
  manufacturer: string
  address: string
  batch_number: string
  production_date: string
  expiry_date: string
  net_weight: string
  feeding_instructions: string
  storage_instructions: string
  created_at: string
  updated_at: string
}

// Beispieldaten für Vorschau
const SAMPLE_INGREDIENTS: Ingredient[] = [
  {
    id: 1,
    name: "Weizen",
    category: "Getreide",
    type: "Einzelfuttermittel",
    protein: 12.0,
    fat: 2.0,
    fiber: 3.0,
    ash: 1.8,
    moisture: 12.0,
    energy: 3200,
    price: 0.28,
    supplier: "Agrar GmbH",
    status: "active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Mais",
    category: "Getreide",
    type: "Einzelfuttermittel",
    protein: 9.0,
    fat: 4.0,
    fiber: 2.5,
    ash: 1.5,
    moisture: 13.0,
    energy: 3300,
    price: 0.26,
    supplier: "Agrar GmbH",
    status: "active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Sojaschrot",
    category: "Eiweißfuttermittel",
    type: "Einzelfuttermittel",
    protein: 48.0,
    fat: 2.0,
    fiber: 4.0,
    ash: 6.0,
    moisture: 12.0,
    energy: 3500,
    price: 0.45,
    supplier: "Protein AG",
    status: "active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

// Hilfsfunktionen
async function getNextId(key: string): Promise<number> {
  try {
    const currentId = (await redis.get<number>(`${key}:id`)) || 0
    await redis.set(`${key}:id`, currentId + 1)
    return currentId + 1
  } catch (error) {
    console.error(`Fehler beim Generieren der nächsten ID für ${key}:`, error)
    return Date.now() // Fallback zu Timestamp
  }
}

// Datenbank-Status
export function isDatabaseConnected(): boolean {
  const url = process.env.KV_REST_API_URL || process.env.KV_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.KV_REST_API_READ_ONLY_TOKEN
  return !!(url && token)
}

export function getDatabaseStatus(): { available: boolean; message: string; isPreview: boolean } {
  const url = process.env.KV_REST_API_URL || process.env.KV_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.KV_REST_API_READ_ONLY_TOKEN

  if (!url || !token) {
    return {
      available: false,
      message: "Upstash Redis Umgebungsvariablen fehlen",
      isPreview: true,
    }
  }

  return {
    available: true,
    message: "Upstash Redis verbunden",
    isPreview: false,
  }
}

// Beispieldaten einfügen
export async function seedSampleData() {
  try {
    const ingredients = await getIngredients()
    if (ingredients.length === 0) {
      for (const ingredient of SAMPLE_INGREDIENTS) {
        await createIngredient({
          name: ingredient.name,
          category: ingredient.category,
          type: ingredient.type,
          protein: ingredient.protein,
          fat: ingredient.fat,
          fiber: ingredient.fiber,
          ash: ingredient.ash,
          moisture: ingredient.moisture,
          energy: ingredient.energy,
          price: ingredient.price,
          supplier: ingredient.supplier,
          status: ingredient.status,
        })
      }
      console.log("Beispieldaten wurden eingefügt")
    }
  } catch (error) {
    console.error("Fehler beim Einfügen der Beispieldaten:", error)
  }
}

// Ingredient Funktionen
export async function getIngredients(): Promise<Ingredient[]> {
  try {
    // Prüfe Verbindung
    if (!isDatabaseConnected()) {
      console.log("Keine Redis-Verbindung, verwende Beispieldaten")
      return SAMPLE_INGREDIENTS
    }

    const ingredientIds = (await redis.smembers("ingredients")) || []

    if (ingredientIds.length === 0) {
      console.log("Keine Zutaten in Redis gefunden, verwende Beispieldaten")
      return SAMPLE_INGREDIENTS
    }

    const ingredients = await Promise.all(
      ingredientIds.map(async (id) => {
        return await redis.get<Ingredient>(`ingredient:${id}`)
      }),
    )

    return ingredients.filter(Boolean) as Ingredient[]
  } catch (error) {
    console.error("Fehler beim Abrufen der Zutaten:", error)
    return SAMPLE_INGREDIENTS // Fallback zu Beispieldaten
  }
}

export async function getIngredientsCount(): Promise<number> {
  try {
    if (!isDatabaseConnected()) {
      return SAMPLE_INGREDIENTS.length
    }

    const ingredientIds = (await redis.smembers("ingredients")) || []
    return ingredientIds.length || SAMPLE_INGREDIENTS.length
  } catch (error) {
    console.error("Fehler beim Zählen der Zutaten:", error)
    return SAMPLE_INGREDIENTS.length
  }
}

export async function createIngredient(
  ingredient: Omit<Ingredient, "id" | "created_at" | "updated_at">,
): Promise<Ingredient> {
  try {
    if (!isDatabaseConnected()) {
      throw new Error("Keine Redis-Verbindung verfügbar")
    }

    const id = await getNextId("ingredient")
    const now = new Date().toISOString()

    const newIngredient: Ingredient = {
      ...ingredient,
      id,
      created_at: now,
      updated_at: now,
    }

    await redis.set(`ingredient:${id}`, newIngredient)
    await redis.sadd("ingredients", id)

    return newIngredient
  } catch (error) {
    console.error("Fehler beim Erstellen der Zutat:", error)
    throw error
  }
}

export async function updateIngredient(id: number, updates: Partial<Ingredient>): Promise<Ingredient> {
  try {
    if (!isDatabaseConnected()) {
      throw new Error("Keine Redis-Verbindung verfügbar")
    }

    const ingredient = await redis.get<Ingredient>(`ingredient:${id}`)

    if (!ingredient) {
      throw new Error(`Zutat mit ID ${id} nicht gefunden`)
    }

    const updatedIngredient: Ingredient = {
      ...ingredient,
      ...updates,
      updated_at: new Date().toISOString(),
    }

    await redis.set(`ingredient:${id}`, updatedIngredient)

    return updatedIngredient
  } catch (error) {
    console.error("Fehler beim Aktualisieren der Zutat:", error)
    throw error
  }
}

export async function deleteIngredient(id: number): Promise<void> {
  try {
    if (!isDatabaseConnected()) {
      throw new Error("Keine Redis-Verbindung verfügbar")
    }

    await redis.del(`ingredient:${id}`)
    await redis.srem("ingredients", id)
  } catch (error) {
    console.error("Fehler beim Löschen der Zutat:", error)
    throw error
  }
}

// Recipe Funktionen
export async function getRecipes(): Promise<Recipe[]> {
  try {
    if (!isDatabaseConnected()) {
      return []
    }

    const recipeIds = (await redis.smembers("recipes")) || []

    const recipes = await Promise.all(
      recipeIds.map(async (id) => {
        return await redis.get<Recipe>(`recipe:${id}`)
      }),
    )

    return recipes.filter(Boolean) as Recipe[]
  } catch (error) {
    console.error("Fehler beim Abrufen der Rezepte:", error)
    return []
  }
}

export async function createRecipe(recipe: Omit<Recipe, "id" | "created_at" | "updated_at">): Promise<Recipe> {
  try {
    if (!isDatabaseConnected()) {
      throw new Error("Keine Redis-Verbindung verfügbar")
    }

    const id = await getNextId("recipe")
    const now = new Date().toISOString()

    const newRecipe: Recipe = {
      ...recipe,
      id,
      created_at: now,
      updated_at: now,
    }

    await redis.set(`recipe:${id}`, newRecipe)
    await redis.sadd("recipes", id)

    return newRecipe
  } catch (error) {
    console.error("Fehler beim Erstellen des Rezepts:", error)
    throw error
  }
}

export async function getRecipeWithIngredients(
  recipeId: number,
): Promise<Recipe & { ingredients: RecipeIngredient[] }> {
  try {
    if (!isDatabaseConnected()) {
      throw new Error("Keine Redis-Verbindung verfügbar")
    }

    const recipe = await redis.get<Recipe>(`recipe:${recipeId}`)

    if (!recipe) {
      throw new Error(`Rezept mit ID ${recipeId} nicht gefunden`)
    }

    const recipeIngredientIds = (await redis.smembers(`recipe:${recipeId}:ingredients`)) || []

    const recipeIngredients = await Promise.all(
      recipeIngredientIds.map(async (id) => {
        const recipeIngredient = await redis.get<RecipeIngredient>(`recipe:${recipeId}:ingredient:${id}`)

        if (recipeIngredient) {
          const ingredient = await redis.get<Ingredient>(`ingredient:${recipeIngredient.ingredient_id}`)
          return {
            ...recipeIngredient,
            ingredient,
          }
        }

        return null
      }),
    )

    return {
      ...recipe,
      ingredients: recipeIngredients.filter(Boolean) as RecipeIngredient[],
    }
  } catch (error) {
    console.error("Fehler beim Abrufen des Rezepts mit Zutaten:", error)
    throw error
  }
}

export async function addIngredientToRecipe(
  recipeId: number,
  ingredientId: number,
  percentage: number,
): Promise<RecipeIngredient> {
  try {
    if (!isDatabaseConnected()) {
      throw new Error("Keine Redis-Verbindung verfügbar")
    }

    const recipe = await redis.get<Recipe>(`recipe:${recipeId}`)
    const ingredient = await redis.get<Ingredient>(`ingredient:${ingredientId}`)

    if (!recipe) {
      throw new Error(`Rezept mit ID ${recipeId} nicht gefunden`)
    }

    if (!ingredient) {
      throw new Error(`Zutat mit ID ${ingredientId} nicht gefunden`)
    }

    const id = await getNextId(`recipe:${recipeId}:ingredient`)

    const recipeIngredient: RecipeIngredient = {
      id,
      recipe_id: recipeId,
      ingredient_id: ingredientId,
      percentage,
    }

    await redis.set(`recipe:${recipeId}:ingredient:${id}`, recipeIngredient)
    await redis.sadd(`recipe:${recipeId}:ingredients`, id)

    return recipeIngredient
  } catch (error) {
    console.error("Fehler beim Hinzufügen der Zutat zum Rezept:", error)
    throw error
  }
}

export async function removeIngredientFromRecipe(recipeId: number, ingredientId: number): Promise<void> {
  try {
    if (!isDatabaseConnected()) {
      throw new Error("Keine Redis-Verbindung verfügbar")
    }

    const recipeIngredientIds = (await redis.smembers(`recipe:${recipeId}:ingredients`)) || []

    for (const id of recipeIngredientIds) {
      const recipeIngredient = await redis.get<RecipeIngredient>(`recipe:${recipeId}:ingredient:${id}`)

      if (recipeIngredient && recipeIngredient.ingredient_id === ingredientId) {
        await redis.del(`recipe:${recipeId}:ingredient:${id}`)
        await redis.srem(`recipe:${recipeId}:ingredients`, id)
        break
      }
    }
  } catch (error) {
    console.error("Fehler beim Entfernen der Zutat aus dem Rezept:", error)
    throw error
  }
}

// Declaration Funktionen
export async function createDeclaration(
  declaration: Omit<Declaration, "id" | "created_at" | "updated_at">,
): Promise<Declaration> {
  try {
    if (!isDatabaseConnected()) {
      throw new Error("Keine Redis-Verbindung verfügbar")
    }

    const id = await getNextId("declaration")
    const now = new Date().toISOString()

    const newDeclaration: Declaration = {
      ...declaration,
      id,
      created_at: now,
      updated_at: now,
    }

    await redis.set(`declaration:${id}`, newDeclaration)
    await redis.sadd("declarations", id)

    return newDeclaration
  } catch (error) {
    console.error("Fehler beim Erstellen der Deklaration:", error)
    throw error
  }
}

export async function getDeclarations(): Promise<Declaration[]> {
  try {
    if (!isDatabaseConnected()) {
      return []
    }

    const declarationIds = (await redis.smembers("declarations")) || []

    const declarations = await Promise.all(
      declarationIds.map(async (id) => {
        return await redis.get<Declaration>(`declaration:${id}`)
      }),
    )

    return declarations.filter(Boolean) as Declaration[]
  } catch (error) {
    console.error("Fehler beim Abrufen der Deklarationen:", error)
    return []
  }
}

// Suchfunktionen
export async function searchIngredients(searchTerm: string, category?: string): Promise<Ingredient[]> {
  try {
    const ingredients = await getIngredients()

    return ingredients.filter((ingredient) => {
      const matchesSearch =
        ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ingredient.supplier.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = !category || category === "all" || ingredient.category === category

      return matchesSearch && matchesCategory
    })
  } catch (error) {
    console.error("Fehler bei der Suche nach Zutaten:", error)
    return []
  }
}
