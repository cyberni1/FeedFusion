import { Redis } from "@upstash/redis"

// Initialize Upstash Redis
let redis: Redis | null = null
let isConnected = false

try {
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    redis = new Redis({
      url: process.env.KV_REST_API_URL,
      token: process.env.KV_REST_API_TOKEN,
    })
    isConnected = true
    console.log("✅ Upstash Redis connection initialized successfully")
  } else {
    console.warn("⚠️ Upstash Redis environment variables not found")
  }
} catch (error) {
  console.error("❌ Failed to initialize Upstash Redis:", error)
  isConnected = false
}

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

// Sample data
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

// Database status check
export function isDatabaseConnected(): boolean {
  return isConnected && !!redis
}

export function getDatabaseStatus(): { available: boolean; message: string; isPreview: boolean } {
  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return {
      available: false,
      message: "Upstash Redis Umgebungsvariablen nicht gesetzt",
      isPreview: true,
    }
  }

  if (!isConnected || !redis) {
    return {
      available: false,
      message: "Upstash Redis Verbindung konnte nicht initialisiert werden",
      isPreview: false,
    }
  }

  return {
    available: true,
    message: "Upstash Redis verbunden",
    isPreview: false,
  }
}

// Ingredient functions
export async function getIngredients(): Promise<Ingredient[]> {
  if (!isConnected || !redis) {
    console.log("Using sample data - Upstash Redis not connected")
    return SAMPLE_INGREDIENTS
  }

  try {
    const ingredients = await redis.get("ingredients")
    if (ingredients) {
      return ingredients as Ingredient[]
    }

    // Seed sample data if none exists
    await seedSampleData()
    return SAMPLE_INGREDIENTS
  } catch (error) {
    console.error("Upstash Redis error:", error)
    return SAMPLE_INGREDIENTS
  }
}

export async function getIngredientsCount(): Promise<number> {
  try {
    const ingredients = await getIngredients()
    return ingredients.filter((i) => i.status === "active").length
  } catch (error) {
    console.error("Error getting ingredients count:", error)
    return SAMPLE_INGREDIENTS.length
  }
}

export async function createIngredient(
  ingredient: Omit<Ingredient, "id" | "created_at" | "updated_at">,
): Promise<Ingredient> {
  if (!isConnected || !redis) {
    throw new Error("Upstash Redis nicht verfügbar - bitte Umgebungsvariablen konfigurieren")
  }

  try {
    const ingredients = await getIngredients()
    const newId = Math.max(...ingredients.map((i) => i.id), 0) + 1

    const newIngredient: Ingredient = {
      ...ingredient,
      id: newId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    const updatedIngredients = [...ingredients, newIngredient]
    await redis.set("ingredients", updatedIngredients)

    return newIngredient
  } catch (error) {
    console.error("Upstash Redis error:", error)
    throw error
  }
}

export async function updateIngredient(id: number, updates: Partial<Ingredient>): Promise<Ingredient> {
  if (!isConnected || !redis) {
    throw new Error("Upstash Redis nicht verfügbar - bitte Umgebungsvariablen konfigurieren")
  }

  try {
    const ingredients = await getIngredients()
    const index = ingredients.findIndex((i) => i.id === id)

    if (index === -1) {
      throw new Error("Ingredient not found")
    }

    const updatedIngredient = {
      ...ingredients[index],
      ...updates,
      updated_at: new Date().toISOString(),
    }

    ingredients[index] = updatedIngredient
    await redis.set("ingredients", ingredients)

    return updatedIngredient
  } catch (error) {
    console.error("Upstash Redis error:", error)
    throw error
  }
}

export async function deleteIngredient(id: number): Promise<void> {
  if (!isConnected || !redis) {
    throw new Error("Upstash Redis nicht verfügbar - bitte Umgebungsvariablen konfigurieren")
  }

  try {
    const ingredients = await getIngredients()
    const filteredIngredients = ingredients.filter((i) => i.id !== id)
    await redis.set("ingredients", filteredIngredients)
  } catch (error) {
    console.error("Upstash Redis error:", error)
    throw error
  }
}

export async function searchIngredients(searchTerm: string, category?: string): Promise<Ingredient[]> {
  try {
    const ingredients = await getIngredients()

    return ingredients.filter((ingredient) => {
      const matchesSearch =
        !searchTerm ||
        ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ingredient.supplier.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = !category || category === "all" || ingredient.category === category

      return matchesSearch && matchesCategory
    })
  } catch (error) {
    console.error("Search error:", error)
    return SAMPLE_INGREDIENTS
  }
}

export async function seedSampleData(): Promise<void> {
  if (!isConnected || !redis) {
    console.log("Cannot seed data - Upstash Redis not connected")
    return
  }

  try {
    await redis.set("ingredients", SAMPLE_INGREDIENTS)
    console.log("Sample data seeded successfully")
  } catch (error) {
    console.error("Error seeding sample data:", error)
  }
}

// Recipe functions (placeholder implementations)
export async function getRecipes(): Promise<Recipe[]> {
  return []
}

export async function createRecipe(recipe: Omit<Recipe, "id" | "created_at" | "updated_at">): Promise<Recipe> {
  throw new Error("Not implemented")
}

export async function getRecipeWithIngredients(
  recipeId: number,
): Promise<Recipe & { ingredients: RecipeIngredient[] }> {
  throw new Error("Not implemented")
}

export async function addIngredientToRecipe(
  recipeId: number,
  ingredientId: number,
  percentage: number,
): Promise<RecipeIngredient> {
  throw new Error("Not implemented")
}

export async function removeIngredientFromRecipe(recipeId: number, ingredientId: number): Promise<void> {
  throw new Error("Not implemented")
}

export async function createDeclaration(
  declaration: Omit<Declaration, "id" | "created_at" | "updated_at">,
): Promise<Declaration> {
  throw new Error("Not implemented")
}

export async function getDeclarations(): Promise<Declaration[]> {
  return []
}
