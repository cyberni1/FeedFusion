import { neon } from "@neondatabase/serverless"

// Check if DATABASE_URL is available
const isDatabaseAvailable = !!process.env.DATABASE_URL

let sql: any = null
if (isDatabaseAvailable) {
  sql = neon(process.env.DATABASE_URL)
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

// Fallback data for development/demo
const DEMO_INGREDIENTS: Ingredient[] = [
  {
    id: 1,
    name: "Hühnerfleischmehl",
    category: "Proteinquelle",
    type: "Einzelfuttermittel",
    protein: 65.0,
    fat: 12.0,
    fiber: 2.5,
    ash: 15.0,
    moisture: 8.0,
    energy: 4200,
    price: 2.45,
    supplier: "Premium Protein GmbH",
    status: "active",
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z",
  },
  {
    id: 2,
    name: "Reis",
    category: "Kohlenhydratquelle",
    type: "Einzelfuttermittel",
    protein: 7.5,
    fat: 0.8,
    fiber: 1.2,
    ash: 1.5,
    moisture: 12.0,
    energy: 3800,
    price: 0.85,
    supplier: "Getreide AG",
    status: "active",
    created_at: "2024-01-14T10:00:00Z",
    updated_at: "2024-01-14T10:00:00Z",
  },
]

// Ingredient functions
export async function getIngredients(): Promise<Ingredient[]> {
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, using demo data")
    return DEMO_INGREDIENTS
  }

  try {
    const result = await sql`
      SELECT * FROM ingredients 
      WHERE status = 'active' 
      ORDER BY name ASC
    `
    return result as Ingredient[]
  } catch (error) {
    console.error("Database error, falling back to demo data:", error)
    return DEMO_INGREDIENTS
  }
}

export async function createIngredient(
  ingredient: Omit<Ingredient, "id" | "created_at" | "updated_at">,
): Promise<Ingredient> {
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, cannot create ingredient")
    throw new Error("Database not available")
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
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, cannot update ingredient")
    throw new Error("Database not available")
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
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, cannot delete ingredient")
    throw new Error("Database not available")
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
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, returning empty recipe list")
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
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, cannot create recipe")
    throw new Error("Database not available")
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
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, using demo recipe with ingredients")
    return {
      id: 0,
      name: "Demo Recipe",
      animal_type: "Dog",
      life_stage: "Adult",
      status: "active",
      version: "1.0",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ingredients: DEMO_INGREDIENTS.map((i) => ({
        id: 0,
        recipe_id: 0,
        ingredient_id: i.id,
        percentage: 10,
        ingredient: i,
      })),
    }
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
    return {
      id: 0,
      name: "Demo Recipe",
      animal_type: "Dog",
      life_stage: "Adult",
      status: "active",
      version: "1.0",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ingredients: DEMO_INGREDIENTS.map((i) => ({
        id: 0,
        recipe_id: 0,
        ingredient_id: i.id,
        percentage: 10,
        ingredient: i,
      })),
    }
  }
}

export async function addIngredientToRecipe(
  recipeId: number,
  ingredientId: number,
  percentage: number,
): Promise<RecipeIngredient> {
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, cannot add ingredient to recipe")
    throw new Error("Database not available")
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
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, cannot remove ingredient from recipe")
    throw new Error("Database not available")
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
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, cannot create declaration")
    throw new Error("Database not available")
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
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, returning empty declaration list")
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
  if (!isDatabaseAvailable || !sql) {
    console.warn("Database not available, using demo data for search")
    return DEMO_INGREDIENTS
  }

  try {
    let query = sql`
      SELECT * FROM ingredients 
      WHERE status = 'active' 
      AND (name ILIKE ${`%${searchTerm}%`} OR supplier ILIKE ${`%${searchTerm}%`})
    `

    if (category && category !== "all") {
      query = sql`
        SELECT * FROM ingredients 
        WHERE status = 'active' 
        AND category = ${category}
        AND (name ILIKE ${`%${searchTerm}%`} OR supplier ILIKE ${`%${searchTerm}%`})
      `
    }

    const result = await query
    return result as Ingredient[]
  } catch (error) {
    console.error("Database error:", error)
    return DEMO_INGREDIENTS
  }
}
