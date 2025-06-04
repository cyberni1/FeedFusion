"use server"

import { revalidatePath } from "next/cache"
import { createIngredient, updateIngredient, deleteIngredient } from "@/lib/upstash"

export async function createIngredientAction(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const type = formData.get("type") as string
    const category = formData.get("category") as string
    const protein = formData.get("protein") as string
    const fat = formData.get("fat") as string
    const fiber = formData.get("fiber") as string
    const ash = formData.get("ash") as string
    const moisture = formData.get("moisture") as string
    const price = formData.get("price") as string
    const supplier = formData.get("supplier") as string

    if (!name) {
      return { success: false, error: "Rohstoffbezeichnung ist erforderlich" }
    }

    const ingredient = await createIngredient({
      name,
      type,
      category,
      protein,
      fat,
      fiber,
      ash,
      moisture,
      price,
      supplier,
      status: "active",
    })

    revalidatePath("/stammdaten")
    return { success: true, ingredient }
  } catch (error) {
    console.error("Error creating ingredient:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Fehler beim Erstellen des Rohstoffs",
    }
  }
}

export async function updateIngredientAction(id: string, formData: FormData) {
  try {
    const name = formData.get("name") as string
    const type = formData.get("type") as string
    const category = formData.get("category") as string
    const protein = formData.get("protein") as string
    const fat = formData.get("fat") as string
    const fiber = formData.get("fiber") as string
    const ash = formData.get("ash") as string
    const moisture = formData.get("moisture") as string
    const price = formData.get("price") as string
    const supplier = formData.get("supplier") as string

    if (!name) {
      return { success: false, error: "Rohstoffbezeichnung ist erforderlich" }
    }

    const ingredient = await updateIngredient(id, {
      name,
      type,
      category,
      protein,
      fat,
      fiber,
      ash,
      moisture,
      price,
      supplier,
    })

    revalidatePath("/stammdaten")
    return { success: true, ingredient }
  } catch (error) {
    console.error("Error updating ingredient:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Fehler beim Aktualisieren des Rohstoffs",
    }
  }
}

export async function deleteIngredientAction(id: string) {
  try {
    await deleteIngredient(id)
    revalidatePath("/stammdaten")
    return { success: true }
  } catch (error) {
    console.error("Error deleting ingredient:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Fehler beim Löschen des Rohstoffs",
    }
  }
}
