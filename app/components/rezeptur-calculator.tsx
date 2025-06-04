"use client"

import { useState, useEffect } from "react"
import { calculateRecipe } from "@/lib/calculator"
import { v4 as uuidv4 } from "uuid"
import type { Recipe } from "@/types/recipe"

const RezepturCalculator = () => {
  const [ingredients, setIngredients] = useState([{ id: uuidv4(), name: "", quantity: 0, unit: "g" }])
  const [targetQuantity, setTargetQuantity] = useState(100)
  const [recipeName, setRecipeName] = useState("")
  const [calculatedRecipe, setCalculatedRecipe] = useState<Recipe | null>(null)
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([])
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    loadSavedRecipes()
  }, [])

  const loadSavedRecipes = async () => {
    try {
      // Hier würden wir normalerweise die Rezepturen aus der Datenbank laden
      // Für jetzt verwenden wir ein leeres Array
      setSavedRecipes([])
    } catch (error) {
      console.error("Failed to load saved recipes:", error)
    }
  }

  const handleIngredientChange = (id: string, field: string, value: any) => {
    setIngredients(
      ingredients.map((ingredient) => (ingredient.id === id ? { ...ingredient, [field]: value } : ingredient)),
    )
  }

  const addIngredient = () => {
    setIngredients([...ingredients, { id: uuidv4(), name: "", quantity: 0, unit: "g" }])
  }

  const removeIngredient = (id: string) => {
    setIngredients(ingredients.filter((ingredient) => ingredient.id !== id))
  }

  const handleCalculate = () => {
    const recipe = calculateRecipe(ingredients, targetQuantity, recipeName)
    setCalculatedRecipe(recipe)
  }

  const handleSaveRecipe = async () => {
    if (!calculatedRecipe) return

    try {
      // Hier würden wir normalerweise die Rezeptur in der Datenbank speichern
      // Für jetzt fügen wir sie nur zum lokalen State hinzu
      setSavedRecipes([...savedRecipes, calculatedRecipe])
      alert("Rezeptur gespeichert!")
    } catch (error) {
      console.error("Failed to save recipe:", error)
      alert("Fehler beim Speichern der Rezeptur.")
    }
  }

  const handleLoadRecipe = async (id: string) => {
    try {
      const recipe = savedRecipes.find((recipe) => recipe.id === id)
      if (!recipe) {
        console.error("Recipe not found with id:", id)
        return
      }

      setRecipeName(recipe.name)
      setTargetQuantity(recipe.targetQuantity)
      setIngredients(recipe.ingredients)
      setCalculatedRecipe(recipe)
      setSelectedRecipeId(id)
      setIsEditing(false)
    } catch (error) {
      console.error("Failed to load recipe:", error)
    }
  }

  const handleUpdateRecipe = async () => {
    if (!calculatedRecipe || !selectedRecipeId) return

    try {
      // Hier würden wir normalerweise die Rezeptur in der Datenbank aktualisieren
      // Für jetzt aktualisieren wir sie nur im lokalen State
      setSavedRecipes(
        savedRecipes.map((recipe) =>
          recipe.id === selectedRecipeId ? { ...calculatedRecipe, id: selectedRecipeId } : recipe,
        ),
      )
      alert("Rezeptur aktualisiert!")
    } catch (error) {
      console.error("Failed to update recipe:", error)
      alert("Fehler beim Aktualisieren der Rezeptur.")
    }
  }

  const handleDeleteRecipe = async () => {
    if (!selectedRecipeId) return

    try {
      // Hier würden wir normalerweise die Rezeptur aus der Datenbank löschen
      // Für jetzt löschen wir sie nur aus dem lokalen State
      setSavedRecipes(savedRecipes.filter((recipe) => recipe.id !== selectedRecipeId))
      setCalculatedRecipe(null)
      setSelectedRecipeId(null)
      setRecipeName("")
      setIngredients([{ id: uuidv4(), name: "", quantity: 0, unit: "g" }])
      alert("Rezeptur gelöscht!")
    } catch (error) {
      console.error("Failed to delete recipe:", error)
      alert("Fehler beim Löschen der Rezeptur.")
    }
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Rezeptur-Rechner</h1>

      <div className="mb-4">
        <label htmlFor="recipeName" className="block text-gray-700 text-sm font-bold mb-2">
          Rezeptur Name:
        </label>
        <input
          type="text"
          id="recipeName"
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          value={recipeName}
          onChange={(e) => setRecipeName(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="targetQuantity" className="block text-gray-700 text-sm font-bold mb-2">
          Zielmenge (g):
        </label>
        <input
          type="number"
          id="targetQuantity"
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          value={targetQuantity}
          onChange={(e) => setTargetQuantity(Number(e.target.value))}
        />
      </div>

      <h2 className="text-xl font-semibold mb-2">Zutaten:</h2>
      {ingredients.map((ingredient) => (
        <div key={ingredient.id} className="mb-2 flex items-center">
          <input
            type="text"
            placeholder="Name"
            className="shadow appearance-none border rounded w-1/3 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mr-2"
            value={ingredient.name}
            onChange={(e) => handleIngredientChange(ingredient.id, "name", e.target.value)}
          />
          <input
            type="number"
            placeholder="Menge"
            className="shadow appearance-none border rounded w-1/4 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mr-2"
            value={ingredient.quantity}
            onChange={(e) => handleIngredientChange(ingredient.id, "quantity", Number(e.target.value))}
          />
          <select
            className="shadow appearance-none border rounded w-1/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mr-2"
            value={ingredient.unit}
            onChange={(e) => handleIngredientChange(ingredient.id, "unit", e.target.value)}
          >
            <option>g</option>
            <option>ml</option>
            <option>%</option>
          </select>
          <button
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="button"
            onClick={() => removeIngredient(ingredient.id)}
          >
            Entfernen
          </button>
        </div>
      ))}
      <button
        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mb-4"
        type="button"
        onClick={addIngredient}
      >
        Zutat hinzufügen
      </button>

      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mr-2"
        type="button"
        onClick={handleCalculate}
      >
        Berechnen
      </button>

      {calculatedRecipe && (
        <div className="mt-4">
          <h2 className="text-xl font-semibold mb-2">Berechnete Rezeptur:</h2>
          <ul className="list-disc list-inside">
            {calculatedRecipe.ingredients.map((ingredient) => (
              <li key={ingredient.id}>
                {ingredient.name}: {ingredient.quantity} {ingredient.unit}
              </li>
            ))}
          </ul>
          <p className="font-bold">Gesamtmenge: {calculatedRecipe.targetQuantity} g</p>
        </div>
      )}

      <button
        className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mr-2"
        type="button"
        onClick={handleSaveRecipe}
      >
        Rezeptur speichern
      </button>

      <div className="mt-4">
        <h2 className="text-xl font-semibold mb-2">Gespeicherte Rezepturen:</h2>
        <ul>
          {savedRecipes.map((recipe) => (
            <li key={recipe.id} className="mb-2">
              <button
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mr-2"
                onClick={() => handleLoadRecipe(recipe.id)}
              >
                {recipe.name}
              </button>
              {selectedRecipeId === recipe.id && (
                <>
                  <button
                    className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mr-2"
                    onClick={() => setIsEditing(true)}
                  >
                    Bearbeiten
                  </button>
                  <button
                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                    onClick={handleDeleteRecipe}
                  >
                    Löschen
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      {isEditing && selectedRecipeId && (
        <button
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          onClick={handleUpdateRecipe}
        >
          Rezeptur aktualisieren
        </button>
      )}
    </div>
  )
}

export default RezepturCalculator
