"use server"

import { revalidatePath } from "next/cache"
import { createIngredient, updateIngredient, deleteIngredient, type Ingredient } from "@/lib/database"

export async function createIngredientAction(formData: FormData) {
  try {
    const ingredient = {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      type: formData.get("type") as string,
      protein: Number.parseFloat(formData.get("protein") as string) || 0,
      fat: Number.parseFloat(formData.get("fat") as string) || 0,
      fiber: Number.parseFloat(formData.get("fiber") as string) || 0,
      ash: Number.parseFloat(formData.get("ash") as string) || 0,
      moisture: Number.parseFloat(formData.get("moisture") as string) || 0,
      energy: Number.parseFloat(formData.get("energy") as string) || 0,
      price: Number.parseFloat(formData.get("price") as string) || 0,
      supplier: (formData.get("supplier") as string) || "Manuell erfasst",
      status: "active",
    }

    const result = await createIngredient(ingredient)
    revalidatePath("/")

    return { success: true, data: result }
  } catch (error) {
    console.error("Error creating ingredient:", error)
    return { success: false, error: "Fehler beim Erstellen des Rohstoffs" }
  }
}

export async function updateIngredientAction(id: number, updates: Partial<Ingredient>) {
  try {
    const result = await updateIngredient(id, updates)
    revalidatePath("/")

    return { success: true, data: result }
  } catch (error) {
    console.error("Error updating ingredient:", error)
    return { success: false, error: "Fehler beim Aktualisieren des Rohstoffs" }
  }
}

export async function deleteIngredientAction(id: number) {
  try {
    await deleteIngredient(id)
    revalidatePath("/")

    return { success: true }
  } catch (error) {
    console.error("Error deleting ingredient:", error)
    return { success: false, error: "Fehler beim Löschen des Rohstoffs" }
  }
}
