"use server"

import { revalidatePath } from "next/cache"
import { createIngredient, updateIngredient, deleteIngredient } from "@/lib/database"

export async function createIngredientAction(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const type = formData.get("type") as string
    const category = formData.get("category") as string
    const protein = Number.parseFloat(formData.get("protein") as string) || 0
    const fat = Number.parseFloat(formData.get("fat") as string) || 0
    const fiber = Number.parseFloat(formData.get("fiber") as string) || 0
    const ash = Number.parseFloat(formData.get("ash") as string) || 0
    const moisture = Number.parseFloat(formData.get("moisture") as string) || 0
    const energy = Number.parseFloat(formData.get("energy") as string) || 0
    const price = Number.parseFloat(formData.get("price") as string) || 0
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
      energy,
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

export async function updateIngredientAction(id: number, formData: FormData) {
  try {
    const name = formData.get("name") as string
    const type = formData.get("type") as string
    const category = formData.get("category") as string
    const protein = Number.parseFloat(formData.get("protein") as string) || 0
    const fat = Number.parseFloat(formData.get("fat") as string) || 0
    const fiber = Number.parseFloat(formData.get("fiber") as string) || 0
    const ash = Number.parseFloat(formData.get("ash") as string) || 0
    const moisture = Number.parseFloat(formData.get("moisture") as string) || 0
    const energy = Number.parseFloat(formData.get("energy") as string) || 0
    const price = Number.parseFloat(formData.get("price") as string) || 0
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
      energy,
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

export async function deleteIngredientAction(id: number) {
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
