import { neon } from "@neondatabase/serverless"

// Check if DATABASE_URL is available and valid
const DATABASE_URL = process.env.DATABASE_URL
const isValidDatabaseUrl = DATABASE_URL && DATABASE_URL.startsWith("postgresql://")

// Initialize database connection only if URL is valid
let sql: any = null
let isConnected = false

if (isValidDatabaseUrl) {
  try {
    sql = neon(DATABASE_URL)
    isConnected = true
    console.log("✅ Neon database connection initialized successfully")
  } catch (error) {
    console.error("❌ Failed to initialize database connection:", error)
    isConnected = false
  }
} else {
  console.warn("⚠️ DATABASE_URL is not set or invalid. Expected format: postgresql://...")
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

// Sample data for when database is not available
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

// Ingredient functions
export async function getIngredients(): Promise<Ingredient[]> {
  if (!isConnected || !sql) {
    console.log("Using sample data - database not connected")
    return SAMPLE_INGREDIENTS
  }

  try {
    const result = await sql`
      SELECT * FROM ingredients 
      WHERE status = 'active' 
      ORDER BY name ASC
    `
    console.log("Database query result:", result.length, "ingredients found")
    return result as Ingredient[]
  } catch (error) {
    console.error("Database error:", error)
    return SAMPLE_INGREDIENTS
  }
}

export async function getIngredientsCount(): Promise<number> {
  if (!isConnected || !sql) {
    return SAMPLE_INGREDIENTS.length
  }

  try {
    const result = await sql`
      SELECT COUNT(*) as count FROM ingredients 
      WHERE status = 'active'
    `
    return Number.parseInt(result[0].count)
  } catch (error) {
    console.error("Database error:", error)
    return SAMPLE_INGREDIENTS.length
  }
}

export async function createIngredient(
  ingredient: Omit<Ingredient, "id" | "created_at" | "updated_at">,
): Promise<Ingredient> {
  if (!isConnected || !sql) {
    throw new Error("Datenbank nicht verfügbar - bitte DATABASE_URL korrekt konfigurieren")
  }

  try {
    const result = await sql`
      INSERT INTO ingredients (
        name, category, type, protein, fat, fiber, ash, moisture, energy, price, supplier, status
      ) VALUES (
        ${ingredient.name}, ${ingredient.category}, ${ingredient.type}, 
        ${ingredient.protein}, ${ingredient.fat}, ${ingredient.fiber}, 
        ${ingredient.ash}, ${ingredient.moisture}, ${ingredient.energy}, 
        ${ingredient.price}, ${ingredient.supplier}, ${ingredient.status}
      )
      RETURNING *
    `
    return result[0] as Ingredient
  } catch (error) {
    console.error("Database error:", error)
    throw error
  }
}

export async function updateIngredient(id: number, updates: Partial<Ingredient>): Promise<Ingredient> {
  if (!isConnected || !sql) {
    throw new Error("Datenbank nicht verfügbar - bitte DATABASE_URL korrekt konfigurieren")
  }

  try {
    const result = await sql`
      UPDATE ingredients 
      SET 
        name = COALESCE(${updates.name}, name),
        category = COALESCE(${updates.category}, category),
        type = COALESCE(${updates.type}, type),
        protein = COALESCE(${updates.protein}, protein),
        fat = COALESCE(${updates.fat}, fat),
        fiber = COALESCE(${updates.fiber}, fiber),
        ash = COALESCE(${updates.ash}, ash),
        moisture = COALESCE(${updates.moisture}, moisture),
        energy = COALESCE(${updates.energy}, energy),
        price = COALESCE(${updates.price}, price),
        supplier = COALESCE(${updates.supplier}, supplier),
        status = COALESCE(${updates.status}, status),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `
    return result[0] as Ingredient
  } catch (error) {
    console.error("Database error:", error)
    throw error
  }
}

export async function deleteIngredient(id: number): Promise<void> {
  if (!isConnected || !sql) {
    throw new Error("Datenbank nicht verfügbar - bitte DATABASE_URL korrekt konfigurieren")
  }

  try {
    await sql`DELETE FROM ingredients WHERE id = ${id}`
  } catch (error) {
    console.error("Database error:", error)
    throw error
  }
}

// Recipe functions
export async function getRecipes(): Promise<Recipe[]> {
  if (!isConnected || !sql) {
    return []
  }

  try {
    const result = await sql`
      SELECT * FROM recipes 
      ORDER BY updated_at DESC
    `
    return result as Recipe[]
  } catch (error) {
    console.error("Database error:", error)
    return []
  }
}

export async function createRecipe(recipe: Omit<Recipe, "id" | "created_at" | "updated_at">): Promise<Recipe> {
  if (!isConnected || !sql) {
    throw new Error("Datenbank nicht verfügbar - bitte DATABASE_URL korrekt konfigurieren")
  }

  try {
    const result = await sql`
      INSERT INTO recipes (name, animal_type, life_stage, status, version)
      VALUES (${recipe.name}, ${recipe.animal_type}, ${recipe.life_stage}, ${recipe.status}, ${recipe.version})
      RETURNING *
    `
    return result[0] as Recipe
  } catch (error) {
    console.error("Database error:", error)
    throw error
  }
}

export async function getRecipeWithIngredients(
  recipeId: number,
): Promise<Recipe & { ingredients: RecipeIngredient[] }> {
  if (!isConnected || !sql) {
    throw new Error("Datenbank nicht verfügbar - bitte DATABASE_URL korrekt konfigurieren")
  }

  try {
    const recipeResult = await sql`
      SELECT * FROM recipes WHERE id = ${recipeId}
    `

    const ingredientsResult = await sql`
      SELECT ri.*, i.name, i.protein, i.fat, i.fiber, i.ash, i.moisture, i.energy, i.price
      FROM recipe_ingredients ri
      JOIN ingredients i ON ri.ingredient_id = i.id
      WHERE ri.recipe_id = ${recipeId}
      ORDER BY ri.percentage DESC
    `

    const recipe = recipeResult[0] as Recipe
    const ingredients = ingredientsResult as (RecipeIngredient & {
      name: string
      protein: number
      fat: number
      fiber: number
      ash: number
      moisture: number
      energy: number
      price: number
    })[]

    return {
      ...recipe,
      ingredients: ingredients,
    }
  } catch (error) {
    console.error("Database error:", error)
    throw error
  }
}

export async function addIngredientToRecipe(
  recipeId: number,
  ingredientId: number,
  percentage: number,
): Promise<RecipeIngredient> {
  if (!isConnected || !sql) {
    throw new Error("Datenbank nicht verfügbar - bitte DATABASE_URL korrekt konfigurieren")
  }

  try {
    const result = await sql`
      INSERT INTO recipe_ingredients (recipe_id, ingredient_id, percentage)
      VALUES (${recipeId}, ${ingredientId}, ${percentage})
      ON CONFLICT (recipe_id, ingredient_id) 
      DO UPDATE SET percentage = ${percentage}, updated_at = CURRENT_TIMESTAMP
      RETURNING *
    `
    return result[0] as RecipeIngredient
  } catch (error) {
    console.error("Database error:", error)
    throw error
  }
}

export async function removeIngredientFromRecipe(recipeId: number, ingredientId: number): Promise<void> {
  if (!isConnected || !sql) {
    throw new Error("Datenbank nicht verfügbar - bitte DATABASE_URL korrekt konfigurieren")
  }

  try {
    await sql`
      DELETE FROM recipe_ingredients 
      WHERE recipe_id = ${recipeId} AND ingredient_id = ${ingredientId}
    `
  } catch (error) {
    console.error("Database error:", error)
    throw error
  }
}

// Declaration functions
export async function createDeclaration(
  declaration: Omit<Declaration, "id" | "created_at" | "updated_at">,
): Promise<Declaration> {
  if (!isConnected || !sql) {
    throw new Error("Datenbank nicht verfügbar - bitte DATABASE_URL korrekt konfigurieren")
  }

  try {
    const result = await sql`
      INSERT INTO declarations (
        recipe_id, product_name, manufacturer, address, batch_number, 
        production_date, expiry_date, net_weight, feeding_instructions, storage_instructions
      ) VALUES (
        ${declaration.recipe_id}, ${declaration.product_name}, ${declaration.manufacturer}, 
        ${declaration.address}, ${declaration.batch_number}, ${declaration.production_date}, 
        ${declaration.expiry_date}, ${declaration.net_weight}, ${declaration.feeding_instructions}, 
        ${declaration.storage_instructions}
      )
      RETURNING *
    `
    return result[0] as Declaration
  } catch (error) {
    console.error("Database error:", error)
    throw error
  }
}

export async function getDeclarations(): Promise<Declaration[]> {
  if (!isConnected || !sql) {
    return []
  }

  try {
    const result = await sql`
      SELECT d.*, r.name as recipe_name 
      FROM declarations d
      JOIN recipes r ON d.recipe_id = r.id
      ORDER BY d.created_at DESC
    `
    return result as (Declaration & { recipe_name: string })[]
  } catch (error) {
    console.error("Database error:", error)
    return []
  }
}

// Search functions
export async function searchIngredients(searchTerm: string, category?: string): Promise<Ingredient[]> {
  if (!isConnected || !sql) {
    return SAMPLE_INGREDIENTS.filter(
      (i) =>
        i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.supplier.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }

  try {
    let query = sql`
      SELECT * FROM ingredients 
      WHERE status = 'active' 
      AND (name ILIKE ${`%${searchTerm}%`} OR supplier ILIKE ${`%${searchTerm}%`})
      ORDER BY name ASC
    `

    if (category && category !== "all") {
      query = sql`
        SELECT * FROM ingredients 
        WHERE status = 'active' 
        AND category = ${category}
        AND (name ILIKE ${`%${searchTerm}%`} OR supplier ILIKE ${`%${searchTerm}%`})
        ORDER BY name ASC
      `
    }

    const result = await query
    return result as Ingredient[]
  } catch (error) {
    console.error("Database error:", error)
    return SAMPLE_INGREDIENTS
  }
}

// Database status check
export function isDatabaseConnected(): boolean {
  return isConnected && !!sql
}

export function getDatabaseStatus(): { available: boolean; message: string; isPreview: boolean } {
  if (!DATABASE_URL) {
    return {
      available: false,
      message: "DATABASE_URL Umgebungsvariable nicht gesetzt",
      isPreview: true,
    }
  }

  if (!isValidDatabaseUrl) {
    return {
      available: false,
      message: "DATABASE_URL ist ungültig - erwartet postgresql://...",
      isPreview: true,
    }
  }

  if (!isConnected || !sql) {
    return {
      available: false,
      message: "Datenbankverbindung konnte nicht initialisiert werden",
      isPreview: false,
    }
  }

  return {
    available: true,
    message: "Neon PostgreSQL Datenbank verbunden",
    isPreview: false,
  }
}
