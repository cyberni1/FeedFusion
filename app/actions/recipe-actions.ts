"use server"

import { revalidatePath } from "next/cache"
import { createRecipe, addIngredientToRecipe, removeIngredientFromRecipe } from "@/lib/database"

export async function createRecipeAction(formData: FormData) {
  try {
    const recipe = {
      name: formData.get("name") as string,
      animal_type: formData.get("animal_type") as string,
      life_stage: formData.get("life_stage") as string,
      status: "draft",
      version: "1.0",
    }

    const result = await createRecipe(recipe)
    revalidatePath("/")

    return { success: true, data: result }
  } catch (error) {
    console.error("Error creating recipe:", error)
    return { success: false, error: "Fehler beim Erstellen der Rezeptur" }
  }
}

export async function addIngredientToRecipeAction(recipeId: number, ingredientId: number, percentage: number) {
  try {
    const result = await addIngredientToRecipe(recipeId, ingredientId, percentage)
    revalidatePath("/")

    return { success: true, data: result }
  } catch (error) {
    console.error("Error adding ingredient to recipe:", error)
    return { success: false, error: "Fehler beim Hinzufügen der Zutat" }
  }
}

export async function removeIngredientFromRecipeAction(recipeId: number, ingredientId: number) {
  try {
    await removeIngredientFromRecipe(recipeId, ingredientId)
    revalidatePath("/")

    return { success: true }
  } catch (error) {
    console.error("Error removing ingredient from recipe:", error)
    return { success: false, error: "Fehler beim Entfernen der Zutat" }
  }
}
