"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calculator,
  Target,
  Plus,
  Save,
  Download,
  AlertTriangle,
  CheckCircle,
  Trash2,
  ChevronDown,
  FileText,
  Printer,
} from "lucide-react"
import RezepturDatabase from "./rezeptur-database"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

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
  {
    id: "2",
    name: "Reis",
    price: 0.85,
    protein: 7.5,
    fat: 0.8,
    fiber: 1.2,
    ash: 1.5,
    moisture: 12.0,
    energy: 3800,
  },
  {
    id: "3",
    name: "Lachsöl",
    price: 8.5,
    protein: 0.0,
    fat: 99.5,
    fiber: 0.0,
    ash: 0.0,
    moisture: 0.5,
    energy: 9000,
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
  moisture: { min: number; max: number; current: number }
  energy: { min: number; max: number; current: number }
}

export default function RezepturCalculator() {
  const [recipeName, setRecipeName] = useState("Premium Hundefutter Adult")
  const [animalType, setAnimalType] = useState("dog")
  const [lifeStage, setLifeStage] = useState("adult")
  const [calculationResult, setCalculationResult] = useState<any>(null)
  const [calculationError, setCalculationError] = useState("")
  const [remarks, setRemarks] = useState("")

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

  const calculateNutrition = (): NutritionalTarget => {
    const protein = ingredients.reduce((sum, ing) => sum + (ing.protein * ing.percentage) / 100, 0)
    const fat = ingredients.reduce((sum, ing) => sum + (ing.fat * ing.percentage) / 100, 0)
    const fiber = ingredients.reduce((sum, ing) => sum + (ing.fiber * ing.percentage) / 100, 0)
    const ash = ingredients.reduce((sum, ing) => sum + (ing.ash * ing.percentage) / 100, 0)
    const moisture = ingredients.reduce((sum, ing) => sum + (ing.moisture * ing.percentage) / 100, 0)
    const energy = ingredients.reduce((sum, ing) => sum + (ing.energy * ing.percentage) / 100, 0)

    return {
      protein: { min: 18, max: 32, current: protein },
      fat: { min: 8, max: 18, current: fat },
      fiber: { min: 2, max: 5, current: fiber },
      ash: { min: 5, max: 10, current: ash },
      moisture: { min: 8, max: 12, current: moisture },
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
      setCalculationError("Die Gesamtsumme beträgt " + totalPercentage.toFixed(1) + "%. Sie muss genau 100% betragen.")
      setCalculationResult(null)
      return
    }

    // Validiere Nährwerte
    const warnings = []
    if (!isNutritionInRange(nutrition.protein)) {
      warnings.push(
        `Protein: ${nutrition.protein.current.toFixed(1)}% (Ziel: ${nutrition.protein.min}-${nutrition.protein.max}%)`,
      )
    }
    if (!isNutritionInRange(nutrition.fat)) {
      warnings.push(`Fett: ${nutrition.fat.current.toFixed(1)}% (Ziel: ${nutrition.fat.min}-${nutrition.fat.max}%)`)
    }
    if (!isNutritionInRange(nutrition.ash)) {
      warnings.push(`Rohasche: ${nutrition.ash.current.toFixed(1)}% (Ziel: ${nutrition.ash.min}-${nutrition.ash.max}%)`)
    }
    if (!isNutritionInRange(nutrition.moisture)) {
      warnings.push(
        `Feuchte: ${nutrition.moisture.current.toFixed(1)}% (Ziel: ${nutrition.moisture.min}-${nutrition.moisture.max}%)`,
      )
    }

    setCalculationResult({
      totalCost,
      nutrition,
      warnings,
      isValid: warnings.length === 0,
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

    const maxIngredient = ingredients.reduce((max, current) => (current.percentage > max.percentage ? current : max))
    const difference = 100.0 - totalPercentage
    const newPercentage = maxIngredient.percentage + difference

    if (newPercentage < 0) {
      alert("Kann nicht auf 100% abstimmen.")
      return
    }

    if (newPercentage > 100) {
      alert("Kann nicht auf 100% abstimmen.")
      return
    }

    setIngredients((prev) =>
      prev.map((ing) =>
        ing.id === maxIngredient.id ? { ...ing, percentage: Math.round(newPercentage * 100) / 100 } : ing,
      ),
    )

    setCalculationError("")
  }

  const exportRecipeAsPDF = async () => {
    try {
      // Dynamischer Import für jsPDF
      const jsPDF = (await import("jspdf")).default
      const autoTable = (await import("jspdf-autotable")).default

      const doc = new jsPDF()

      // Header
      doc.setFontSize(20)
      doc.text("FeedFusion - Rezepturanalyse", 20, 20)

      doc.setFontSize(16)
      doc.text(recipeName, 20, 35)

      doc.setFontSize(12)
      doc.text(
        `Tierart: ${animalType === "dog" ? "Hund" : animalType === "cat" ? "Katze" : animalType === "horse" ? "Pferd" : "Vogel"}`,
        20,
        45,
      )
      doc.text(`Lebensstadium: ${lifeStage === "puppy" ? "Welpe" : lifeStage === "adult" ? "Adult" : "Senior"}`, 20, 55)
      doc.text(`Erstellt am: ${new Date().toLocaleDateString("de-DE")}`, 20, 65)

      // Rohstoffzusammensetzung
      doc.setFontSize(14)
      doc.text("Rohstoffzusammensetzung:", 20, 85)

      const ingredientData = ingredients.map((ing) => [
        ing.name,
        `${ing.percentage.toFixed(2)}%`,
        `${ing.protein.toFixed(1)}%`,
        `${ing.fat.toFixed(1)}%`,
        `${ing.fiber.toFixed(1)}%`,
        `${ing.ash.toFixed(1)}%`,
        `${ing.moisture.toFixed(1)}%`,
        `${ing.price.toFixed(2)} €/kg`,
      ])

      autoTable(doc, {
        head: [["Rohstoff", "Anteil", "Protein", "Fett", "Faser", "Asche", "Feuchte", "Preis"]],
        body: ingredientData,
        startY: 95,
        styles: { fontSize: 10 },
        headStyles: { fillColor: [41, 128, 185] },
      })

      // Nährwerte
      const finalY = (doc as any).lastAutoTable.finalY + 20
      doc.setFontSize(14)
      doc.text("Berechnete Nährwerte:", 20, finalY)

      const nutritionData = [
        [
          "Rohprotein",
          `${nutrition.protein.current.toFixed(1)}%`,
          `${nutrition.protein.min}-${nutrition.protein.max}%`,
        ],
        ["Rohfett", `${nutrition.fat.current.toFixed(1)}%`, `${nutrition.fat.min}-${nutrition.fat.max}%`],
        ["Rohfaser", `${nutrition.fiber.current.toFixed(1)}%`, `${nutrition.fiber.min}-${nutrition.fiber.max}%`],
        ["Rohasche", `${nutrition.ash.current.toFixed(1)}%`, `${nutrition.ash.min}-${nutrition.ash.max}%`],
        [
          "Feuchte",
          `${nutrition.moisture.current.toFixed(1)}%`,
          `${nutrition.moisture.min}-${nutrition.moisture.max}%`,
        ],
        [
          "Energie",
          `${nutrition.energy.current.toFixed(0)} kcal/kg`,
          `${nutrition.energy.min}-${nutrition.energy.max} kcal/kg`,
        ],
      ]

      autoTable(doc, {
        head: [["Nährstoff", "Ist-Wert", "Zielbereich (Nur bei Alleinfuttermittel)"]],
        body: nutritionData,
        startY: finalY + 10,
        styles: { fontSize: 10 },
        headStyles: { fillColor: [46, 125, 50] },
      })

      // Kosten
      const costY = (doc as any).lastAutoTable.finalY + 20
      doc.setFontSize(12)
      doc.text(`Gesamtkosten: ${totalCost.toFixed(3)} €/kg`, 20, costY)
      doc.text(`Gesamtanteil: ${totalPercentage.toFixed(2)}%`, 20, costY + 10)

      // Footer
      doc.setFontSize(8)
      doc.text("Erstellt mit FeedFusion - Professionelle Futtermittelkalkulation", 20, 280)

      // Download
      doc.save(`${recipeName.replace(/[^a-z0-9]/gi, "_")}_${new Date().toISOString().split("T")[0]}.pdf`)
    } catch (error) {
      console.error("PDF Export Fehler:", error)
      alert("PDF-Export fehlgeschlagen. Bitte versuchen Sie es erneut.")
    }
  }

  const printRecipe = () => {
    window.print()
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
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button>
                    <Download className="h-4 w-4 mr-2" />
                    Exportieren
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => exportRecipeAsPDF()}>
                    <FileText className="h-4 w-4 mr-2" />
                    Als PDF exportieren
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => printRecipe()}>
                    <Printer className="h-4 w-4 mr-2" />
                    Drucken
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
                <CardContent className="space-y-4">
                  {/* Spaltenüberschriften hinzufügen */}
                  <div className="grid grid-cols-12 gap-4 items-center border-b pb-2 font-medium text-sm text-muted-foreground">
                    <div className="col-span-5">Rohstoff</div>
                    <div className="col-span-3">Anteil (%)</div>
                    <div className="col-span-3">Kosten (€/kg)</div>
                    <div className="col-span-1"></div>
                  </div>

                  {ingredients.map((ingredient) => (
                    <div key={ingredient.id} className="grid grid-cols-12 gap-4 items-center border rounded-lg p-3">
                      <div className="col-span-5">
                        <Input
                          placeholder="Rohstoffname"
                          value={ingredient.name}
                          onChange={(e) => updateIngredientName(ingredient.id, e.target.value)}
                        />
                      </div>
                      <div className="col-span-3">
                        <Input
                          type="number"
                          value={ingredient.percentage || ""}
                          onChange={(e) =>
                            updateIngredientPercentage(ingredient.id, Number.parseFloat(e.target.value) || 0)
                          }
                          placeholder="0.00"
                        />
                      </div>
                      <div className="col-span-3">
                        <Input
                          type="number"
                          value={ingredient.price || ""}
                          onChange={(e) => updateIngredientPrice(ingredient.id, Number.parseFloat(e.target.value) || 0)}
                          placeholder="Preis €/kg"
                        />
                      </div>
                      <div className="col-span-1">
                        <Button variant="ghost" size="sm" onClick={() => removeIngredient(ingredient.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}

                  <div className="border-t pt-4">
                    <div className="flex justify-between font-bold">
                      <span>Gesamt: {totalPercentage.toFixed(2)}%</span>
                      <span>Kosten: {totalCost.toFixed(3)} €/kg</span>
                    </div>
                  </div>

                  <div className="pt-4 space-y-4">
                    <Button onClick={calculateRecipe} className="w-full" size="lg">
                      <Calculator className="h-4 w-4 mr-2" />
                      Berechnen
                    </Button>

                    <Button onClick={autoTuneRecipe} variant="outline" className="w-full" size="lg">
                      <Target className="h-4 w-4 mr-2" />
                      Auto-Tuning
                    </Button>

                    {calculationError && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-red-800">
                          <AlertTriangle className="h-5 w-5" />
                          <span className="font-medium">Fehler</span>
                        </div>
                        <p className="text-sm text-red-700 mt-1">{calculationError}</p>
                      </div>
                    )}

                    {calculationResult && (
                      <div
                        className={`border rounded-lg p-4 ${calculationResult.isValid ? "bg-green-50 border-green-200" : "bg-yellow-50 border-yellow-200"}`}
                      >
                        <div className="flex items-center gap-2 mb-3">
                          {calculationResult.isValid ? (
                            <>
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <span className="font-medium text-green-800">Berechnung erfolgreich</span>
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="h-5 w-5 text-yellow-600" />
                              <span className="font-medium text-yellow-800">Warnungen vorhanden</span>
                            </>
                          )}
                        </div>
                        <div className="text-sm space-y-1">
                          <p>Gesamtkosten: {calculationResult.totalCost.toFixed(3)} €/kg</p>
                          {calculationResult.warnings && calculationResult.warnings.length > 0 && (
                            <div className="mt-2">
                              <p className="font-medium">Nährwert-Warnungen:</p>
                              <ul className="list-disc list-inside">
                                {calculationResult.warnings.map((warning: string, index: number) => (
                                  <li key={index} className="text-yellow-700">
                                    {warning}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Nährwerte</CardTitle>
                  <p className="text-xs text-muted-foreground">Zielwerte gelten nur für Alleinfuttermittel</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(nutrition).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label>
                          {key === "protein"
                            ? "Rohprotein"
                            : key === "fat"
                              ? "Rohfett"
                              : key === "fiber"
                                ? "Rohfaser"
                                : key === "ash"
                                  ? "Rohasche"
                                  : key === "moisture"
                                    ? "Feuchte"
                                    : "Energie"}
                        </Label>
                        <Badge variant={isNutritionInRange(value) ? "default" : "destructive"}>
                          {value.current.toFixed(1)}
                          {key === "energy" ? " kcal" : "%"}
                        </Badge>
                      </div>
                      <Progress value={((value.current - value.min) / (value.max - value.min)) * 100} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>
                          Min: {value.min}
                          {key === "energy" ? " kcal" : "%"} (Alleinfutter)
                        </span>
                        <span>
                          Max: {value.max}
                          {key === "energy" ? " kcal" : "%"} (Alleinfutter)
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Trockensubstanz-Analyse</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Feuchte:</span>
                    <span>{nutrition.moisture.current.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Trockensubstanz:</span>
                    <span>{(100 - nutrition.moisture.current).toFixed(1)}%</span>
                  </div>
                  <div className="text-xs text-muted-foreground">Alle Nährwerte bezogen auf Originalsubstanz</div>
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
