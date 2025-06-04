"use client"

import { useState, useEffect } from "react"
import {
  calculateRecipe,
  autoOptimizeRecipe,
  calculateTotalPercentage,
  convertToPercentages,
  convertGramsToPercentageDisplay,
} from "@/lib/calculator"
import { v4 as uuidv4 } from "uuid"
import type { Recipe } from "@/types/recipe"
import { AlertCircle, Zap, Percent, Calculator, ArrowRightLeft } from "lucide-react"
import { IngredientInput } from "./ingredient-input"

const RezepturCalculator = () => {
  const [ingredients, setIngredients] = useState([{ id: uuidv4(), name: "", quantity: 0, unit: "g" }])
  const [targetQuantity, setTargetQuantity] = useState(100)
  const [recipeName, setRecipeName] = useState("")
  const [productCategory, setProductCategory] = useState("Ergänzungsfuttermittel für Hunde")
  const [calculatedRecipe, setCalculatedRecipe] = useState<Recipe | null>(null)
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([])
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isPercentageMode, setIsPercentageMode] = useState(false)
  const [showOptimizationAlert, setShowOptimizationAlert] = useState(false)
  const [showPercentageConversion, setShowPercentageConversion] = useState(false)

  const productCategories = [
    "Ergänzungsfuttermittel für Hunde",
    "Ergänzungsfuttermittel für Katzen",
    "Kosmetischer Artikel für Hunde",
    "Kosmetischer Artikel für Katzen",
  ]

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
    setIngredients([...ingredients, { id: uuidv4(), name: "", quantity: 0, unit: isPercentageMode ? "%" : "g" }])
  }

  const removeIngredient = (id: string) => {
    setIngredients(ingredients.filter((ingredient) => ingredient.id !== id))
  }

  const handleCalculate = () => {
    const recipe = calculateRecipe(ingredients, targetQuantity, recipeName)
    // Füge Produktkategorie zur Rezeptur hinzu
    const recipeWithCategory = {
      ...recipe,
      productCategory: productCategory,
    }
    setCalculatedRecipe(recipeWithCategory)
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
      setProductCategory(recipe.productCategory || "Ergänzungsfuttermittel für Hunde")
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
      const updatedRecipe = {
        ...calculatedRecipe,
        id: selectedRecipeId,
        productCategory: productCategory,
      }
      setSavedRecipes(savedRecipes.map((recipe) => (recipe.id === selectedRecipeId ? updatedRecipe : recipe)))
      setCalculatedRecipe(updatedRecipe)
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
      setProductCategory("Ergänzungsfuttermittel für Hunde")
      setIngredients([{ id: uuidv4(), name: "", quantity: 0, unit: "g" }])
      alert("Rezeptur gelöscht!")
    } catch (error) {
      console.error("Failed to delete recipe:", error)
      alert("Fehler beim Löschen der Rezeptur.")
    }
  }

  const handleAutoOptimize = () => {
    const optimizedIngredients = autoOptimizeRecipe(ingredients, isPercentageMode ? 100 : targetQuantity)
    setIngredients(optimizedIngredients)
    setShowOptimizationAlert(true)
    setTimeout(() => setShowOptimizationAlert(false), 3000)
  }

  const handleTogglePercentageMode = () => {
    if (isPercentageMode) {
      // Von Prozent zu Gramm: Skaliere auf Zielmenge
      const scaledIngredients = ingredients.map((ingredient) => ({
        ...ingredient,
        quantity: Math.round((ingredient.quantity / 100) * targetQuantity * 100) / 100,
        unit: "g",
      }))
      setIngredients(scaledIngredients)
    } else {
      // Von Gramm zu Prozent
      const percentageIngredients = convertToPercentages(ingredients)
      const updatedIngredients = percentageIngredients.map((ingredient) => ({
        ...ingredient,
        unit: "%",
      }))
      setIngredients(updatedIngredients)
    }
    setIsPercentageMode(!isPercentageMode)
  }

  const handleShowPercentageConversion = () => {
    setShowPercentageConversion(!showPercentageConversion)
  }

  const getTotalPercentage = () => {
    return calculateTotalPercentage(ingredients)
  }

  const getStatusColor = () => {
    const total = getTotalPercentage()
    const target = isPercentageMode ? 100 : targetQuantity

    if (Math.abs(total - target) < 0.1) return "text-green-600"
    if (total > target) return "text-red-600"
    return "text-yellow-600"
  }

  const getValidationMessage = () => {
    if (!isPercentageMode) return null
    const total = getTotalPercentage()
    if (total > 100) {
      return `Achtung: Gesamtanteil beträgt ${total}% (${(total - 100).toFixed(1)}% zu viel)`
    }
    if (total < 100) {
      return `Hinweis: Gesamtanteil beträgt ${total}% (${(100 - total).toFixed(1)}% fehlen noch)`
    }
    return "✓ Perfekt: Gesamtanteil beträgt genau 100%"
  }

  const generateDeclarationText = () => {
    if (!calculatedRecipe) return ""

    // Sortiere Zutaten nach Menge (absteigend)
    const sortedIngredients = calculatedRecipe.ingredients
      .sort((a, b) => b.quantity - a.quantity)
      .map((ing) => ing.name)
      .join(", ")

    return `${calculatedRecipe.name}

${calculatedRecipe.productCategory || productCategory}

Zusammensetzung:
${sortedIngredients}

Zusatzstoffe pro kg:
[Hier Zusatzstoffe eintragen]

Analytische Bestandteile:
Feuchtigkeit 20,0 %, Rohprotein 15,0 %, Rohasche 7,5 %, Rohfett 3,0 %, Rohfaser 2,5 %.`
  }

  // Berechne Prozent-Umrechnung für Gramm-Eingaben
  const percentageConversion = convertGramsToPercentageDisplay(ingredients)

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <Calculator className="h-8 w-8 text-blue-600" />
            Rezeptur-Rechner
          </h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => isPercentageMode && handleTogglePercentageMode()}
                className={`px-3 py-2 rounded-md font-medium transition-all ${
                  !isPercentageMode ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-800"
                }`}
              >
                Gramm (g)
              </button>
              <button
                onClick={() => !isPercentageMode && handleTogglePercentageMode()}
                className={`px-3 py-2 rounded-md font-medium transition-all ${
                  isPercentageMode ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-800"
                }`}
              >
                Prozent (%)
              </button>
            </div>

            {!isPercentageMode && (
              <button
                onClick={handleShowPercentageConversion}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  showPercentageConversion ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                <ArrowRightLeft className="h-4 w-4" />
                In % umrechnen
              </button>
            )}

            <button
              onClick={handleAutoOptimize}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105"
            >
              <Zap className="h-4 w-4" />
              Auto-Optimierung
            </button>
          </div>
        </div>

        {showOptimizationAlert && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-green-600" />
            <span className="text-green-800">
              Die Zutat mit dem höchsten Anteil wurde automatisch angepasst, um auf{" "}
              {isPercentageMode ? "100%" : `${targetQuantity}g`} zu kommen!
            </span>
          </div>
        )}

        {isPercentageMode && (
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Percent className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-800">Prozent-Modus aktiv</span>
            </div>
            <p className="text-sm text-blue-700">
              Geben Sie die Anteile in Prozent ein. Die Summe sollte 100% ergeben. Nutzen Sie die Auto-Optimierung, um
              automatisch auf 100% zu kommen.
            </p>
          </div>
        )}

        {!isPercentageMode && showPercentageConversion && percentageConversion.totalGrams > 0 && (
          <div className="mb-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <ArrowRightLeft className="h-5 w-5 text-orange-600" />
              <span className="font-medium text-orange-800">Prozent-Umrechnung</span>
              <span className="text-sm text-orange-600">
                (Basierend auf {percentageConversion.totalGrams}g Gesamtmenge)
              </span>
            </div>
            <div className="grid gap-2">
              {percentageConversion.percentage
                .filter((ing) => ing.name.trim() !== "" && ing.quantity > 0)
                .map((ingredient) => (
                  <div
                    key={ingredient.id}
                    className="flex justify-between items-center py-2 px-3 bg-white rounded border"
                  >
                    <span className="font-medium text-gray-700">{ingredient.name}</span>
                    <span className="text-orange-700 font-bold">{ingredient.quantity}%</span>
                  </div>
                ))}
            </div>
            <div className="mt-3 pt-3 border-t border-orange-200">
              <div className="flex justify-between items-center text-sm font-medium text-orange-800">
                <span>Gesamt:</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <label htmlFor="recipeName" className="block text-gray-700 text-sm font-bold mb-2">
              Rezeptur Name:
            </label>
            <input
              type="text"
              id="recipeName"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={recipeName}
              onChange={(e) => setRecipeName(e.target.value)}
              placeholder="z.B. Gelenk-Vital Snacks"
            />
          </div>

          <div>
            <label htmlFor="productCategory" className="block text-gray-700 text-sm font-bold mb-2">
              Produktkategorie:
            </label>
            <select
              id="productCategory"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={productCategory}
              onChange={(e) => setProductCategory(e.target.value)}
            >
              {productCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {!isPercentageMode && (
            <div>
              <label htmlFor="targetQuantity" className="block text-gray-700 text-sm font-bold mb-2">
                Zielmenge (g):
              </label>
              <input
                type="number"
                id="targetQuantity"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={targetQuantity}
                onChange={(e) => setTargetQuantity(Number(e.target.value))}
              />
            </div>
          )}
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Zutaten:</h2>
            <div className="text-right">
              <div className={`text-lg font-bold ${getStatusColor()}`}>
                Gesamt: {getTotalPercentage()}
                {isPercentageMode ? "%" : "g"}
              </div>
              {isPercentageMode && (
                <div
                  className={`text-sm mt-1 ${
                    getTotalPercentage() === 100
                      ? "text-green-600"
                      : getTotalPercentage() > 100
                        ? "text-red-600"
                        : "text-yellow-600"
                  }`}
                >
                  {getValidationMessage()}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {ingredients.map((ingredient, index) => (
              <div key={ingredient.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium text-gray-500 w-8">{index + 1}.</div>
                <IngredientInput
                  value={ingredient.name}
                  onChange={(value) => handleIngredientChange(ingredient.id, "name", value)}
                  placeholder="Zutat eingeben oder auswählen..."
                  className="flex-1"
                />
                <input
                  type="number"
                  step={isPercentageMode ? "0.1" : "0.01"}
                  min="0"
                  max={isPercentageMode ? "100" : undefined}
                  placeholder={isPercentageMode ? "0.0" : "Menge"}
                  className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={ingredient.quantity || ""}
                  onChange={(e) => handleIngredientChange(ingredient.id, "quantity", Number(e.target.value))}
                />
                <select
                  className="w-16 px-2 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={ingredient.unit}
                  onChange={(e) => handleIngredientChange(ingredient.id, "unit", e.target.value)}
                >
                  <option value={isPercentageMode ? "%" : "g"}>{isPercentageMode ? "%" : "g"}</option>
                  {!isPercentageMode && <option value="ml">ml</option>}
                </select>
                <button
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  type="button"
                  onClick={() => removeIngredient(ingredient.id)}
                  disabled={ingredients.length === 1}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <button
            className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
            type="button"
            onClick={addIngredient}
          >
            + Zutat hinzufügen
          </button>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
            type="button"
            onClick={handleCalculate}
          >
            Berechnen
          </button>

          {calculatedRecipe && (
            <button
              className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
              type="button"
              onClick={handleSaveRecipe}
            >
              Speichern
            </button>
          )}
        </div>

        {calculatedRecipe && (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-blue-800">Berechnete Rezeptur:</h2>
              <div className="grid gap-2">
                {calculatedRecipe.ingredients.map((ingredient) => (
                  <div
                    key={ingredient.id}
                    className="flex justify-between items-center py-2 border-b border-blue-200 last:border-b-0"
                  >
                    <span className="font-medium">{ingredient.name}</span>
                    <span className="text-blue-700 font-bold">
                      {ingredient.quantity} {ingredient.unit}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-blue-200">
                <div className="flex justify-between items-center text-lg font-bold text-blue-800">
                  <span>Gesamtmenge:</span>
                  <span>
                    {calculatedRecipe.targetQuantity} {isPercentageMode ? "%" : "g"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm text-blue-600 mt-1">
                  <span>Kategorie:</span>
                  <span>{calculatedRecipe.productCategory || productCategory}</span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-green-800">Deklarationstext:</h3>
              <div className="bg-white border rounded-lg p-4">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">{generateDeclarationText()}</pre>
              </div>
              <button
                className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                onClick={() => {
                  navigator.clipboard.writeText(generateDeclarationText())
                  alert("Deklarationstext wurde in die Zwischenablage kopiert!")
                }}
              >
                Text kopieren
              </button>
            </div>
          </div>
        )}

        {savedRecipes.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Gespeicherte Rezepturen:</h2>
            <div className="grid gap-2">
              {savedRecipes.map((recipe) => (
                <div key={recipe.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <button
                      className="text-left font-medium text-gray-800 hover:text-blue-600 transition-colors"
                      onClick={() => handleLoadRecipe(recipe.id)}
                    >
                      {recipe.name}
                    </button>
                    <div className="text-sm text-gray-500">
                      {recipe.productCategory || "Ergänzungsfuttermittel für Hunde"}
                    </div>
                  </div>
                  {selectedRecipeId === recipe.id && (
                    <div className="flex gap-2">
                      <button
                        className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white text-sm rounded transition-colors"
                        onClick={() => setIsEditing(true)}
                      >
                        Bearbeiten
                      </button>
                      <button
                        className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition-colors"
                        onClick={handleDeleteRecipe}
                      >
                        Löschen
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {isEditing && selectedRecipeId && (
          <div className="mt-4">
            <button
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
              onClick={handleUpdateRecipe}
            >
              Rezeptur aktualisieren
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default RezepturCalculator
