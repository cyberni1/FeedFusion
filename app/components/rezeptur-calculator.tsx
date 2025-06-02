"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, Target, Plus, Minus, Save, Download, AlertTriangle, CheckCircle, Beaker } from "lucide-react"
import RezepturDatabase from "./rezeptur-database"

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
    },
    {
      id: "3",
      name: "Lachsöl",
      percentage: 5.0,
      protein: 0.0,
      fat: 99.5,
      fiber: 0.0,
      ash: 0.0,
      moisture: 0.5,
      energy: 9000,
      price: 8.5,
    },
    {
      id: "4",
      name: "Süßkartoffel",
      percentage: 20.0,
      protein: 2.0,
      fat: 0.1,
      fiber: 3.0,
      ash: 1.0,
      moisture: 77.0,
      energy: 360,
      price: 1.2,
    },
  ])

  // Calculate current nutritional values
  const calculateNutrition = (): NutritionalTarget => {
    const totalPercentage = ingredients.reduce((sum, ing) => sum + ing.percentage, 0)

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
      prev.map((ing) => (ing.id === id ? { ...ing, percentage: Math.max(0, Math.min(100, newPercentage)) } : ing)),
    )
  }

  const addIngredient = () => {
    const newIngredient: RecipeIngredient = {
      id: Date.now().toString(),
      name: "Neuer Rohstoff",
      percentage: 0,
      protein: 0,
      fat: 0,
      fiber: 0,
      ash: 0,
      moisture: 0,
      energy: 0,
      price: 0,
    }
    setIngredients((prev) => [...prev, newIngredient])
  }

  const removeIngredient = (id: string) => {
    setIngredients((prev) => prev.filter((ing) => ing.id !== id))
  }

  const isNutritionInRange = (nutrient: { min: number; max: number; current: number }) => {
    return nutrient.current >= nutrient.min && nutrient.current <= nutrient.max
  }

  const optimizeRecipe = () => {
    // Simplified optimization algorithm
    alert("Rezeptur wird optimiert... (Demo-Funktion)")
  }

  const saveRecipe = () => {
    // Save recipe logic
    alert("Rezeptur wurde gespeichert!")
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
              <Button variant="outline" onClick={saveRecipe}>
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <div>
                      <Label>Gesamtanteil</Label>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-lg font-bold ${totalPercentage === 100 ? "text-green-600" : "text-red-600"}`}
                        >
                          {totalPercentage.toFixed(1)}%
                        </span>
                        {totalPercentage === 100 ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-red-600" />
                        )}
                      </div>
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
                    {ingredients.map((ingredient) => (
                      <div key={ingredient.id} className="border rounded-lg p-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                          <div>
                            <Label>Rohstoff</Label>
                            <Input
                              value={ingredient.name}
                              onChange={(e) => {
                                setIngredients((prev) =>
                                  prev.map((ing) =>
                                    ing.id === ingredient.id ? { ...ing, name: e.target.value } : ing,
                                  ),
                                )
                              }}
                            />
                          </div>
                          <div>
                            <Label>Anteil (%)</Label>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateIngredientPercentage(ingredient.id, ingredient.percentage - 0.5)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <Input
                                type="number"
                                value={ingredient.percentage}
                                onChange={(e) =>
                                  updateIngredientPercentage(ingredient.id, Number.parseFloat(e.target.value) || 0)
                                }
                                className="text-center"
                                step="0.1"
                                min="0"
                                max="100"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateIngredientPercentage(ingredient.id, ingredient.percentage + 0.5)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <div>
                            <Label>Kosten (€/kg)</Label>
                            <div className="text-sm font-medium">
                              {((ingredient.price * ingredient.percentage) / 100).toFixed(3)}
                            </div>
                          </div>
                          <div className="flex justify-end">
                            <Button variant="ghost" size="sm" onClick={() => removeIngredient(ingredient.id)}>
                              <Minus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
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

              <Card>
                <CardHeader>
                  <CardTitle>Optimierung</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button onClick={optimizeRecipe} className="w-full">
                    <Beaker className="h-4 w-4 mr-2" />
                    Rezeptur optimieren
                  </Button>
                  <div className="text-sm text-muted-foreground">
                    Automatische Anpassung für optimale Nährwerte und Kosten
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
