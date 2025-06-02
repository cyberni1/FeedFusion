"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, Target, Plus, Minus, Save, Download, AlertTriangle, CheckCircle, Trash2 } from "lucide-react"
import RezepturDatabase from "./rezeptur-database"

// Verfügbare Rohstoffe aus der Datenbank
const availableIngredientsData = [
  {
    id: "1",
    name: "Hühnerfleischmehl",
    price: 2.45,
    protein: 65.0,
    fat: 12.0,
    fiber: 2.5,
    ash: 15.0,
    moisture: 8.0,
    energy: 4200,
  },
  { id: "2", name: "Reis", price: 0.85, protein: 7.5, fat: 0.8, fiber: 1.2, ash: 1.5, moisture: 12.0, energy: 3800 },
  { id: "3", name: "Lachsöl", price: 8.5, protein: 0.0, fat: 99.5, fiber: 0.0, ash: 0.0, moisture: 0.5, energy: 9000 },
  {
    id: "4",
    name: "Süßkartoffel",
    price: 1.2,
    protein: 2.0,
    fat: 0.1,
    fiber: 3.0,
    ash: 1.0,
    moisture: 77.0,
    energy: 360,
  },
  {
    id: "5",
    name: "Rübenschnitzel",
    price: 0.65,
    protein: 9.0,
    fat: 0.7,
    fiber: 18.0,
    ash: 4.8,
    moisture: 12.0,
    energy: 2800,
  },
]

interface RecipeIngredient {
  id: string
  name: string
  percentage: number
  protein: number
  fat: number
  fiber: number
  ash: number
  moisture: number
  energy: number
  price: number
  isCustom: boolean
}

interface NutritionalTarget {
  protein: { min: number; max: number; current: number }
  fat: { min: number; max: number; current: number }
  fiber: { min: number; max: number; current: number }
  ash: { min: number; max: number; current: number }
  energy: { min: number; max: number; current: number }
}

export default function RezepturCalculator() {
  const [recipeName, setRecipeName] = useState("Premium Hundefutter Adult")
  const [animalType, setAnimalType] = useState("dog")
  const [lifeStage, setLifeStage] = useState("adult")
  const [calculationResult, setCalculationResult] = useState<any>(null)
  const [calculationError, setCalculationError] = useState("")

  const [ingredients, setIngredients] = useState<RecipeIngredient[]>([
    {
      id: "1",
      name: "Hühnerfleischmehl",
      percentage: 35.0,
      protein: 65.0,
      fat: 12.0,
      fiber: 2.5,
      ash: 15.0,
      moisture: 8.0,
      energy: 4200,
      price: 2.45,
      isCustom: false,
    },
    {
      id: "2",
      name: "Reis",
      percentage: 25.0,
      protein: 7.5,
      fat: 0.8,
      fiber: 1.2,
      ash: 1.5,
      moisture: 12.0,
      energy: 3800,
      price: 0.85,
      isCustom: false,
    },
  ])

  // Calculate current nutritional values
  const calculateNutrition = (): NutritionalTarget => {
    const protein = ingredients.reduce((sum, ing) => sum + (ing.protein * ing.percentage) / 100, 0)
    const fat = ingredients.reduce((sum, ing) => sum + (ing.fat * ing.percentage) / 100, 0)
    const fiber = ingredients.reduce((sum, ing) => sum + (ing.fiber * ing.percentage) / 100, 0)
    const ash = ingredients.reduce((sum, ing) => sum + (ing.ash * ing.percentage) / 100, 0)
    const energy = ingredients.reduce((sum, ing) => sum + (ing.energy * ing.percentage) / 100, 0)

    return {
      protein: { min: 18, max: 32, current: protein },
      fat: { min: 8, max: 18, current: fat },
      fiber: { min: 2, max: 5, current: fiber },
      ash: { min: 5, max: 10, current: ash },
      energy: { min: 3500, max: 4200, current: energy },
    }
  }

  const nutrition = calculateNutrition()
  const totalPercentage = ingredients.reduce((sum, ing) => sum + ing.percentage, 0)
  const totalCost = ingredients.reduce((sum, ing) => sum + (ing.price * ing.percentage) / 100, 0)

  const updateIngredientPercentage = (id: string, newPercentage: number) => {
    setIngredients((prev) =>
      prev.map((ing) =>
        ing.id === id ? { ...ing, percentage: Math.round(Math.max(0, Math.min(100, newPercentage)) * 100) / 100 } : ing,
      ),
    )
  }

  const updateIngredientName = (id: string, newName: string) => {
    // Prüfe ob es ein Rohstoff aus der Datenbank ist
    const dbIngredient = availableIngredientsData.find((ing) => ing.name === newName)

    setIngredients((prev) =>
      prev.map((ing) =>
        ing.id === id
          ? {
              ...ing,
              name: newName,
              isCustom: !dbIngredient,
              price: dbIngredient?.price || ing.price,
              protein: dbIngredient?.protein || (ing.isCustom ? ing.protein : 0),
              fat: dbIngredient?.fat || (ing.isCustom ? ing.fat : 0),
              fiber: dbIngredient?.fiber || (ing.isCustom ? ing.fiber : 0),
              ash: dbIngredient?.ash || (ing.isCustom ? ing.ash : 0),
              moisture: dbIngredient?.moisture || (ing.isCustom ? ing.moisture : 0),
              energy: dbIngredient?.energy || (ing.isCustom ? ing.energy : 0),
            }
          : ing,
      ),
    )
  }

  const updateIngredientPrice = (id: string, newPrice: number) => {
    setIngredients((prev) => prev.map((ing) => (ing.id === id ? { ...ing, price: newPrice } : ing)))
  }

  const addIngredient = () => {
    const newIngredient: RecipeIngredient = {
      id: Date.now().toString(),
      name: "",
      percentage: 0,
      protein: 0,
      fat: 0,
      fiber: 0,
      ash: 0,
      moisture: 0,
      energy: 0,
      price: 0,
      isCustom: true,
    }
    setIngredients((prev) => [...prev, newIngredient])
  }

  const removeIngredient = (id: string) => {
    setIngredients((prev) => prev.filter((ing) => ing.id !== id))
  }

  const calculateRecipe = () => {
    if (Math.abs(totalPercentage - 100) > 0.01) {
      setCalculationError(`Die Gesamtsumme beträgt ${totalPercentage.toFixed(1)}%. Sie muss genau 100% betragen.`)
      setCalculationResult(null)
      return
    }

    // Erfolgreiche Berechnung
    setCalculationResult({
      totalCost,
      nutrition,
      isValid: true,
    })
    setCalculationError("")
  }

  const isNutritionInRange = (nutrient: { min: number; max: number; current: number }) => {
    return nutrient.current >= nutrient.min && nutrient.current <= nutrient.max
  }

  const autoTuneRecipe = () => {
    if (ingredients.length === 0) {
      alert("Keine Rohstoffe vorhanden zum Abstimmen")
      return
    }

    // Finde den Rohstoff mit dem höchsten Anteil
    const maxIngredient = ingredients.reduce((max, current) => (current.percentage > max.percentage ? current : max))

    // Berechne die Differenz zu 100%
    const difference = 100.0 - totalPercentage

    // Prüfe ob der größte Rohstoff genug Spielraum hat
    const newPercentage = maxIngredient.percentage + difference

    if (newPercentage < 0) {
      alert(`Kann nicht auf 100% abstimmen. ${maxIngredient.name} würde negativ werden.`)
      return
    }

    if (newPercentage > 100) {
      alert(`Kann nicht auf 100% abstimmen. ${maxIngredient.name} würde über 100% steigen.`)
      return
    }

    // Führe die Anpassung durch
    setIngredients((prev) =>
      prev.map((ing) =>
        ing.id === maxIngredient.id ? { ...ing, percentage: Math.round(newPercentage * 100) / 100 } : ing,
      ),
    )

    // Lösche vorherige Fehlermeldungen
    setCalculationError("")
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Rezepturverwaltung</h2>
          <p className="text-muted-foreground">Rezepturen erstellen, bearbeiten und verwalten</p>
        </div>
      </div>

      <Tabs defaultValue="create" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="create">Rezeptur erstellen</TabsTrigger>
          <TabsTrigger value="database">Rezeptur-Datenbank</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold">Neue Rezeptur erstellen</h3>
            <div className="flex gap-2">
              <Button variant="outline">
                <Save className="h-4 w-4 mr-2" />
                Speichern
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Exportieren
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recipe Configuration */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Rezeptur-Grunddaten</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="recipeName">Rezepturname</Label>
                      <Input id="recipeName" value={recipeName} onChange={(e) => setRecipeName(e.target.value)} />
                    </div>
                    <div>
                      <Label htmlFor="animalType">Tierart</Label>
                      <select
                        id="animalType"
                        value={animalType}
                        onChange={(e) => setAnimalType(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      >
                        <option value="dog">Hund</option>
                        <option value="cat">Katze</option>
                        <option value="horse">Pferd</option>
                        <option value="bird">Vogel</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="lifeStage">Lebensstadium</Label>
                      <select
                        id="lifeStage"
                        value={lifeStage}
                        onChange={(e) => setLifeStage(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      >
                        <option value="puppy">Welpe</option>
                        <option value="adult">Adult</option>
                        <option value="senior">Senior</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Rohstoffzusammensetzung
                    <Button onClick={addIngredient} size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Hinzufügen
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="grid grid-cols-12 gap-4 items-center font-medium text-sm text-muted-foreground border-b pb-2">
                      <div className="col-span-5">Rohstoff</div>
                      <div className="col-span-4 text-center">Anteil (%)</div>
                      <div className="col-span-2 text-right">Kosten (Anteil)</div>
                      <div className="col-span-1"></div>
                    </div>

                    {/* Ingredients */}
                    {ingredients.map((ingredient) => (
                      <div key={ingredient.id} className="grid grid-cols-12 gap-4 items-center border rounded-lg p-3">
                        {/* Rohstoff */}
                        <div className="col-span-5">
                          {ingredient.isCustom ? (
                            <div className="space-y-2">
                              <Input
                                placeholder="Rohstoffname eingeben"
                                value={ingredient.name}
                                onChange={(e) => updateIngredientName(ingredient.id, e.target.value)}
                              />
                              <Input
                                placeholder="Preis €/kg"
                                type="number"
                                step="0.01"
                                value={ingredient.price || ""}
                                onChange={(e) =>
                                  updateIngredientPrice(ingredient.id, Number.parseFloat(e.target.value) || 0)
                                }
                              />
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <select
                                value={ingredient.name}
                                onChange={(e) => updateIngredientName(ingredient.id, e.target.value)}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                              >
                                <option value="">Rohstoff wählen...</option>
                                {availableIngredientsData.map((ing) => (
                                  <option key={ing.id} value={ing.name}>
                                    {ing.name} ({ing.price.toFixed(2)} €/kg)
                                  </option>
                                ))}
                                <option value="CUSTOM">--- Freie Eingabe ---</option>
                              </select>
                              {ingredient.name === "CUSTOM" && (
                                <Input
                                  placeholder="Rohstoffname eingeben"
                                  onChange={(e) => {
                                    setIngredients((prev) =>
                                      prev.map((ing) =>
                                        ing.id === ingredient.id
                                          ? { ...ing, name: e.target.value, isCustom: true }
                                          : ing,
                                      ),
                                    )
                                  }}
                                />
                              )}
                            </div>
                          )}
                          {ingredient.isCustom && ingredient.name && (
                            <Badge variant="outline" className="text-xs mt-1">
                              Freie Eingabe
                            </Badge>
                          )}
                        </div>

                        {/* Anteil (%) */}
                        <div className="col-span-4">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateIngredientPercentage(ingredient.id, ingredient.percentage - 0.01)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <Input
                              type="number"
                              value={ingredient.percentage || ""}
                              onChange={(e) =>
                                updateIngredientPercentage(ingredient.id, Number.parseFloat(e.target.value) || 0)
                              }
                              className="text-center"
                              step="0.01"
                              min="0"
                              max="100"
                              placeholder="0.00"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateIngredientPercentage(ingredient.id, ingredient.percentage + 0.01)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>

                        {/* Kosten (Anteil) */}
                        <div className="col-span-2 text-right">
                          <div className="font-medium">
                            {((ingredient.price * ingredient.percentage) / 100).toFixed(3)} €
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {ingredient.price > 0 ? `${ingredient.price.toFixed(2)} €/kg` : "Preis fehlt"}
                          </div>
                        </div>

                        {/* Aktionen */}
                        <div className="col-span-1 flex justify-end">
                          <Button variant="ghost" size="sm" onClick={() => removeIngredient(ingredient.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}

                    {ingredients.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        Keine Rohstoffe hinzugefügt. Klicken Sie auf "Hinzufügen" um zu beginnen.
                      </div>
                    )}

                    {/* Gesamtsumme */}
                    <div className="border-t pt-4">
                      <div className="grid grid-cols-12 gap-4 items-center font-bold">
                        <div className="col-span-5">Gesamt</div>
                        <div className="col-span-4 text-center">
                          <span className={totalPercentage === 100 ? "text-green-600" : "text-red-600"}>
                            {totalPercentage.toFixed(2)}%
                          </span>
                        </div>
                        <div className="col-span-2 text-right">{totalCost.toFixed(3)} €</div>
                        <div className="col-span-1"></div>
                      </div>
                    </div>

                    {/* Berechnen Button */}
                    <div className="pt-4 space-y-4">
                      <Button onClick={calculateRecipe} className="w-full" size="lg">
                        <Calculator className="h-4 w-4 mr-2" />
                        Berechnen
                      </Button>

                      {/* Auto-Tuning Button */}
                      <Button onClick={autoTuneRecipe} variant="outline" className="w-full" size="lg">
                        <Target className="h-4 w-4 mr-2" />
                        Automatisches Rezeptur-Tuning
                      </Button>
                      <p className="text-xs text-muted-foreground text-center">
                        Stimmt die Rezeptur automatisch auf 100,00% ab. Anpassung erfolgt am Rohstoff mit dem höchsten
                        Anteil.
                      </p>

                      {/* Error Message */}
                      {calculationError && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                          <div className="flex items-center gap-2 text-red-800">
                            <AlertTriangle className="h-5 w-5" />
                            <span className="font-medium">Berechnungsfehler</span>
                          </div>
                          <p className="text-sm text-red-700 mt-1">{calculationError}</p>
                        </div>
                      )}

                      {/* Success Result */}
                      {calculationResult && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <div className="flex items-center gap-2 text-green-800 mb-3">
                            <CheckCircle className="h-5 w-5" />
                            <span className="font-medium">Berechnung erfolgreich</span>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-green-700">Gesamtkosten:</span>
                              <div className="font-bold text-lg">{calculationResult.totalCost.toFixed(3)} €/kg</div>
                            </div>
                            <div>
                              <span className="text-green-700">Rohprotein:</span>
                              <div className="font-bold">{calculationResult.nutrition.protein.current.toFixed(1)}%</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Nutritional Analysis */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Nährwert-Zielwerte
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(nutrition).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label className="capitalize">
                          {key === "protein"
                            ? "Rohprotein"
                            : key === "fat"
                              ? "Rohfett"
                              : key === "fiber"
                                ? "Rohfaser"
                                : key === "ash"
                                  ? "Rohasche"
                                  : key === "energy"
                                    ? "Energie"
                                    : key}
                        </Label>
                        <Badge variant={isNutritionInRange(value) ? "default" : "destructive"}>
                          {value.current.toFixed(1)}
                          {key === "energy" ? " kcal/kg" : "%"}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <Progress
                          value={((value.current - value.min) / (value.max - value.min)) * 100}
                          className="h-2"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>
                            Min: {value.min}
                            {key === "energy" ? " kcal/kg" : "%"}
                          </span>
                          <span>
                            Max: {value.max}
                            {key === "energy" ? " kcal/kg" : "%"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Kostenkalkulation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Rohstoffkosten:</span>
                      <span className="font-medium">{totalCost.toFixed(3)} €/kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Produktionskosten:</span>
                      <span className="font-medium">0.250 €/kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Verpackung:</span>
                      <span className="font-medium">0.180 €/kg</span>
                    </div>
                    <hr />
                    <div className="flex justify-between font-bold">
                      <span>Gesamtkosten:</span>
                      <span>{(totalCost + 0.25 + 0.18).toFixed(3)} €/kg</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="database">
          <RezepturDatabase />
        </TabsContent>
      </Tabs>
    </div>
  )
}
