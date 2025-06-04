import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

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

// Ingredient functions
export async function getIngredients(): Promise<Ingredient[]> {
  try {
    const { data, error } = await supabase
      .from("ingredients")
      .select("*")
      .eq("status", "active")
      .order("name", { ascending: true })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error("Supabase error:", error)
    return []
  }
}

export async function createIngredient(
  ingredient: Omit<Ingredient, "id" | "created_at" | "updated_at">,
): Promise<Ingredient> {
  try {
    const { data, error } = await supabase.from("ingredients").insert([ingredient]).select().single()

    if (error) throw error
    return data
  } catch (error) {
    console.error("Supabase error:", error)
    throw error
  }
}

export async function updateIngredient(id: number, updates: Partial<Ingredient>): Promise<Ingredient> {
  try {
    const { data, error } = await supabase.from("ingredients").update(updates).eq("id", id).select().single()

    if (error) throw error
    return data
  } catch (error) {
    console.error("Supabase error:", error)
    throw error
  }
}

export async function deleteIngredient(id: number): Promise<void> {
  try {
    const { error } = await supabase.from("ingredients").delete().eq("id", id)

    if (error) throw error
  } catch (error) {
    console.error("Supabase error:", error)
    throw error
  }
}

export async function searchIngredients(searchTerm: string, category?: string): Promise<Ingredient[]> {
  try {
    let query = supabase.from("ingredients").select("*").eq("status", "active")

    if (searchTerm) {
      query = query.or(`name.ilike.%${searchTerm}%,supplier.ilike.%${searchTerm}%`)
    }

    if (category && category !== "all") {
      query = query.eq("category", category)
    }

    const { data, error } = await query.order("name", { ascending: true })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error("Supabase error:", error)
    return []
  }
}

// Database status check
export function isDatabaseConnected(): boolean {
  return !!(supabaseUrl && supabaseKey)
}

export function getDatabaseStatus(): { available: boolean; message: string; isPreview: boolean } {
  if (!supabaseUrl || !supabaseKey) {
    return {
      available: false,
      message: "Supabase-Konfiguration fehlt",
      isPreview: true,
    }
  }

  return {
    available: true,
    message: "Supabase PostgreSQL Datenbank verbunden",
    isPreview: false,
  }
}
