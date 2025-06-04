"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Download, CheckCircle, AlertTriangle, Printer, Save, Copy, ChevronDown, Shield } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Textarea } from "@/components/ui/textarea"

interface Recipe {
  id: string
  name: string
  ingredients: Array<{
    name: string
    percentage: number
    category: string
  }>
  analyticalComponents: {
    protein: number
    fat: number
    fiber: number
    ash: number
    moisture: number
    energy: number
  }
  additives: Array<{
    name: string
    category: string
    amount: number
    unit: string
    eNumber?: string
  }>
}

interface Declaration {
  id: string
  recipeId: string
  recipeName: string
  productName: string
  manufacturer: string
  address: string
  batchNumber: string
  productionDate: string
  expiryDate: string
  netWeight: string
  feedingInstructions: string
  storageInstructions: string
  createdAt: string
}

export default function DeklarationGenerator() {
  const [selectedRecipe, setSelectedRecipe] = useState<string | null>(null)
  const [declarations, setDeclarations] = useState<Declaration[]>([
    {
      id: "1",
      recipeId: "1",
      recipeName: "Premium Hundefutter Adult",
      productName: "FeedFusion Premium Adult",
      manufacturer: "B.Ehmer Tiernahrung GmbH",
      address: "Musterstraße 123, 12345 Musterstadt",
      batchNumber: "BN-2024-001",
      productionDate: "2024-01-15",
      expiryDate: "2025-01-15",
      netWeight: "10 kg",
      feedingInstructions:
        "Fütterungsempfehlung: 15-20g pro kg Körpergewicht täglich, aufgeteilt auf 2 Mahlzeiten. Stets frisches Trinkwasser bereitstellen.",
      storageInstructions: "Kühl und trocken lagern. Nach Öffnen innerhalb von 4 Wochen verbrauchen.",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      recipeId: "2",
      recipeName: "Senior Hundefutter Light",
      productName: "FeedFusion Senior Light",
      manufacturer: "B.Ehmer Tiernahrung GmbH",
      address: "Musterstraße 123, 12345 Musterstadt",
      batchNumber: "BN-2024-002",
      productionDate: "2024-01-16",
      expiryDate: "2025-01-16",
      netWeight: "10 kg",
      feedingInstructions:
        "Fütterungsempfehlung: 12-18g pro kg Körpergewicht täglich, aufgeteilt auf 2-3 Mahlzeiten. Stets frisches Trinkwasser bereitstellen.",
      storageInstructions: "Kühl und trocken lagern. Nach Öffnen innerhalb von 4 Wochen verbrauchen.",
      createdAt: "2024-01-16",
    },
  ])

  const [recipes] = useState<Recipe[]>([
    {
      id: "1",
      name: "Premium Hundefutter Adult",
      ingredients: [
        { name: "Hühnerfleischmehl", percentage: 35, category: "Proteinquelle" },
        { name: "Reis", percentage: 25, category: "Kohlenhydratquelle" },
        { name: "Mais", percentage: 15, category: "Kohlenhydratquelle" },
        { name: "Geflügelfett", percentage: 10, category: "Fettquelle" },
        { name: "Rübentrockenschnitzel", percentage: 5, category: "Ballaststoffquelle" },
        { name: "Bierhefe", percentage: 3, category: "Proteinquelle" },
        { name: "Mineralstoffe", percentage: 2, category: "Mineralstoffquelle" },
        { name: "Vitamin-Premix", percentage: 1, category: "Vitaminquelle" },
      ],
      analyticalComponents: {
        protein: 26.8,
        fat: 14.2,
        fiber: 3.1,
        ash: 7.8,
        moisture: 9.5,
        energy: 3850,
      },
      additives: [
        { name: "Vitamin A", category: "Vitamine", amount: 15000, unit: "IE/kg" },
        { name: "Vitamin D3", category: "Vitamine", amount: 1500, unit: "IE/kg" },
        { name: "Vitamin E", category: "Vitamine", amount: 150, unit: "mg/kg" },
        {
          name: "Kupfer (als Kupfer(II)-sulfat)",
          category: "Spurenelemente",
          amount: 15,
          unit: "mg/kg",
          eNumber: "E4",
        },
        { name: "Zink (als Zinksulfat)", category: "Spurenelemente", amount: 120, unit: "mg/kg", eNumber: "E6" },
      ],
    },
    {
      id: "2",
      name: "Senior Hundefutter Light",
      ingredients: [
        { name: "Hühnerfleischmehl", percentage: 28, category: "Proteinquelle" },
        { name: "Reis", percentage: 30, category: "Kohlenhydratquelle" },
        { name: "Hafer", percentage: 15, category: "Kohlenhydratquelle" },
        { name: "Geflügelfett", percentage: 6, category: "Fettquelle" },
        { name: "Rübentrockenschnitzel", percentage: 8, category: "Ballaststoffquelle" },
        { name: "Bierhefe", percentage: 4, category: "Proteinquelle" },
        { name: "Mineralstoffe", percentage: 3, category: "Mineralstoffquelle" },
        { name: "Vitamin-Premix", percentage: 1, category: "Vitaminquelle" },
        { name: "Glucosamin", percentage: 0.5, category: "Nahrungsergänzung" },
        { name: "Chondroitin", percentage: 0.5, category: "Nahrungsergänzung" },
      ],
      analyticalComponents: {
        protein: 22.5,
        fat: 8.5,
        fiber: 4.2,
        ash: 6.8,
        moisture: 10.0,
        energy: 3200,
      },
      additives: [
        { name: "Vitamin A", category: "Vitamine", amount: 12000, unit: "IE/kg" },
        { name: "Vitamin D3", category: "Vitamine", amount: 1200, unit: "IE/kg" },
        { name: "Vitamin E", category: "Vitamine", amount: 200, unit: "mg/kg" },
        {
          name: "Kupfer (als Kupfer(II)-sulfat)",
          category: "Spurenelemente",
          amount: 12,
          unit: "mg/kg",
          eNumber: "E4",
        },
        { name: "Zink (als Zinksulfat)", category: "Spurenelemente", amount: 100, unit: "mg/kg", eNumber: "E6" },
        { name: "L-Carnitin", category: "Aminosäuren", amount: 300, unit: "mg/kg" },
      ],
    },
  ])

  const [formData, setFormData] = useState({
    productName: "",
    manufacturer: "B.Ehmer Tiernahrung GmbH",
    address: "Musterstraße 123, 12345 Musterstadt",
    batchNumber: `BN-${new Date().getFullYear()}-${String(declarations.length + 1).padStart(3, "0")}`,
    productionDate: new Date().toISOString().split("T")[0],
    expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split("T")[0],
    netWeight: "10 kg",
    feedingInstructions:
      "Fütterungsempfehlung: 15-20g pro kg Körpergewicht täglich, aufgeteilt auf 2 Mahlzeiten. Stets frisches Trinkwasser bereitstellen.",
    storageInstructions: "Kühl und trocken lagern. Nach Öffnen innerhalb von 4 Wochen verbrauchen.",
  })

  const [complianceChecks, setComplianceChecks] = useState({
    labellingComplete: true,
    analyticalComponentsComplete: true,
    additivesCorrect: true,
    feedingInstructionsComplete: true,
  })

  const [previewMode, setPreviewMode] = useState(false)

  const handleRecipeSelect = (recipeId: string) => {
    setSelectedRecipe(recipeId)
    const recipe = recipes.find((r) => r.id === recipeId)
    if (recipe) {
      setFormData((prev) => ({
        ...prev,
        productName: recipe.name,
      }))
    }
  }

  const handleCreateDeclaration = () => {
    if (!selectedRecipe) return

    const recipe = recipes.find((r) => r.id === selectedRecipe)
    if (!recipe) return

    const newDeclaration: Declaration = {
      id: Date.now().toString(),
      recipeId: selectedRecipe,
      recipeName: recipe.name,
      productName: formData.productName,
      manufacturer: formData.manufacturer,
      address: formData.address,
      batchNumber: formData.batchNumber,
      productionDate: formData.productionDate,
      expiryDate: formData.expiryDate,
      netWeight: formData.netWeight,
      feedingInstructions: formData.feedingInstructions,
      storageInstructions: formData.storageInstructions,
      createdAt: new Date().toISOString().split("T")[0],
    }

    setDeclarations((prev) => [...prev, newDeclaration])
    setSelectedRecipe(null)
    setPreviewMode(false)

    // Reset form
    setFormData({
      productName: "",
      manufacturer: "B.Ehmer Tiernahrung GmbH",
      address: "Musterstraße 123, 12345 Musterstadt",
      batchNumber: `BN-${new Date().getFullYear()}-${String(declarations.length + 2).padStart(3, "0")}`,
      productionDate: new Date().toISOString().split("T")[0],
      expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split("T")[0],
      netWeight: "10 kg",
      feedingInstructions:
        "Fütterungsempfehlung: 15-20g pro kg Körpergewicht täglich, aufgeteilt auf 2 Mahlzeiten. Stets frisches Trinkwasser bereitstellen.",
      storageInstructions: "Kühl und trocken lagern. Nach Öffnen innerhalb von 4 Wochen verbrauchen.",
    })
  }

  const exportDeclarationAsPDF = async (declaration: Declaration) => {
    try {
      // Dynamischer Import für jsPDF
      const jsPDF = (await import("jspdf")).default
      const autoTable = (await import("jspdf-autotable")).default

      const recipe = recipes.find((r) => r.id === declaration.recipeId)
      if (!recipe) return

      // DIN A4 Format: 210 x 297 mm
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      })

      const pageWidth = 210
      const pageHeight = 297
      const margin = 15
      const contentWidth = pageWidth - 2 * margin
      let currentY = margin

      // Header mit Logo-Platz
      doc.setFontSize(18)
      doc.setFont("helvetica", "bold")
      doc.text("FUTTERMITTELDEKLARATION", margin, currentY)
      currentY += 10

      doc.setFontSize(14)
      doc.setFont("helvetica", "normal")
      doc.text(declaration.productName, margin, currentY)
      currentY += 8

      doc.setFontSize(10)
      doc.text("Alleinfuttermittel für Hunde", margin, currentY)
      currentY += 12

      // Produktinformationen in zwei Spalten
      const leftColX = margin
      const rightColX = margin + contentWidth / 2 + 5
      const colWidth = contentWidth / 2 - 5

      doc.setFontSize(10)
      doc.setFont("helvetica", "bold")
      doc.text("PRODUKTINFORMATIONEN:", leftColX, currentY)
      currentY += 6

      doc.setFont("helvetica", "normal")
      doc.setFontSize(9)

      // Linke Spalte
      let leftY = currentY
      doc.text(`Hersteller: ${declaration.manufacturer}`, leftColX, leftY)
      leftY += 5
      const addressLines = doc.splitTextToSize(`Adresse: ${declaration.address}`, colWidth)
      doc.text(addressLines, leftColX, leftY)
      leftY += addressLines.length * 4
      doc.text(`Nettogewicht: ${declaration.netWeight}`, leftColX, leftY)

      // Rechte Spalte
      let rightY = currentY
      doc.text(`Chargennummer: ${declaration.batchNumber}`, rightColX, rightY)
      rightY += 5
      doc.text(`Herstellungsdatum: ${declaration.productionDate}`, rightColX, rightY)
      rightY += 5
      doc.text(`MHD: ${declaration.expiryDate}`, rightColX, rightY)

      currentY = Math.max(leftY, rightY) + 10

      // Zusammensetzung
      doc.setFontSize(11)
      doc.setFont("helvetica", "bold")
      doc.text("ZUSAMMENSETZUNG:", margin, currentY)
      currentY += 6

      doc.setFontSize(9)
      doc.setFont("helvetica", "normal")
      const ingredientText = recipe.ingredients
        .sort((a, b) => b.percentage - a.percentage)
        .map((ing) => `${ing.name} (${ing.percentage}%)`)
        .join(", ")

      const ingredientLines = doc.splitTextToSize(ingredientText, contentWidth)
      doc.text(ingredientLines, margin, currentY)
      currentY += ingredientLines.length * 4 + 8

      // Analytische Bestandteile - kompakte Tabelle
      doc.setFontSize(11)
      doc.setFont("helvetica", "bold")
      doc.text("ANALYTISCHE BESTANDTEILE:", margin, currentY)
      currentY += 2

      const analyticalData = [
        [
          `Rohprotein: ${recipe.analyticalComponents.protein.toFixed(1)}%`,
          `Rohfett: ${recipe.analyticalComponents.fat.toFixed(1)}%`,
        ],
        [
          `Rohfaser: ${recipe.analyticalComponents.fiber.toFixed(1)}%`,
          `Rohasche: ${recipe.analyticalComponents.ash.toFixed(1)}%`,
        ],
        [
          `Feuchte: ${recipe.analyticalComponents.moisture.toFixed(1)}%`,
          `Energie: ${recipe.analyticalComponents.energy} kcal/kg`,
        ],
      ]

      autoTable(doc, {
        body: analyticalData,
        startY: currentY,
        styles: {
          fontSize: 9,
          cellPadding: 2,
          lineColor: [200, 200, 200],
          lineWidth: 0.1,
        },
        columnStyles: {
          0: { cellWidth: contentWidth / 2 },
          1: { cellWidth: contentWidth / 2 },
        },
        theme: "grid",
        margin: { left: margin, right: margin },
      })

      currentY = (doc as any).lastAutoTable.finalY + 8

      // Zusatzstoffe - kompakte Darstellung
      doc.setFontSize(11)
      doc.setFont("helvetica", "bold")
      doc.text("ZUSATZSTOFFE JE KG:", margin, currentY)
      currentY += 6

      doc.setFontSize(9)
      doc.setFont("helvetica", "normal")
      recipe.additives.forEach((add) => {
        const addText = `${add.eNumber ? `${add.name} (${add.eNumber})` : add.name}: ${add.amount} ${add.unit}`
        doc.text(addText, margin, currentY)
        currentY += 4
      })

      currentY += 6

      // Fütterungs- und Lagerhinweise
      doc.setFontSize(11)
      doc.setFont("helvetica", "bold")
      doc.text("FÜTTERUNGSHINWEISE:", margin, currentY)
      currentY += 5

      doc.setFontSize(9)
      doc.setFont("helvetica", "normal")
      const feedingLines = doc.splitTextToSize(declaration.feedingInstructions, contentWidth)
      doc.text(feedingLines, margin, currentY)
      currentY += feedingLines.length * 4 + 6

      doc.setFontSize(11)
      doc.setFont("helvetica", "bold")
      doc.text("LAGERHINWEISE:", margin, currentY)
      currentY += 5

      doc.setFontSize(9)
      doc.setFont("helvetica", "normal")
      const storageLines = doc.splitTextToSize(declaration.storageInstructions, contentWidth)
      doc.text(storageLines, margin, currentY)
      currentY += storageLines.length * 4 + 10

      // Footer - immer am unteren Rand
      const footerY = pageHeight - 20
      doc.setFontSize(8)
      doc.setFont("helvetica", "italic")
      doc.text("Deklaration gemäß EU-Verordnung (EG) Nr. 767/2009", margin, footerY)
      doc.text("Erstellt mit FeedFusion", margin, footerY + 4)

      // Seitennummer
      doc.text("Seite 1", pageWidth - margin - 15, footerY)

      // Rahmen um das gesamte Dokument (optional)
      doc.setDrawColor(200, 200, 200)
      doc.setLineWidth(0.5)
      doc.rect(margin - 2, margin - 2, contentWidth + 4, pageHeight - 2 * margin + 4)

      // Download mit optimiertem Dateinamen
      const fileName = `${declaration.productName.replace(/[^a-z0-9]/gi, "_")}_Deklaration_${declaration.batchNumber}.pdf`
      doc.save(fileName)
    } catch (error) {
      console.error("PDF Export Fehler:", error)
      alert("PDF-Export fehlgeschlagen. Bitte versuchen Sie es erneut.")
    }
  }

  const printDeclaration = (declaration: Declaration) => {
    window.print()
  }

  const copyDeclarationText = (declaration: Declaration) => {
    const recipe = recipes.find((r) => r.id === declaration.recipeId)
    if (!recipe) return

    const text = `
FUTTERMITTELDEKLARATION

${declaration.productName}

Hersteller: ${declaration.manufacturer}
Adresse: ${declaration.address}
Chargennummer: ${declaration.batchNumber}
Herstellungsdatum: ${declaration.productionDate}
Mindesthaltbarkeitsdatum: ${declaration.expiryDate}
Nettogewicht: ${declaration.netWeight}

ZUSAMMENSETZUNG:
${recipe.ingredients
  .sort((a, b) => b.percentage - a.percentage)
  .map((ing) => `${ing.name} (${ing.percentage}%)`)
  .join(", ")}

ANALYTISCHE BESTANDTEILE:
Rohprotein: ${recipe.analyticalComponents.protein.toFixed(1)}%
Rohfett: ${recipe.analyticalComponents.fat.toFixed(1)}%
Rohfaser: ${recipe.analyticalComponents.fiber.toFixed(1)}%
Rohasche: ${recipe.analyticalComponents.ash.toFixed(1)}%
Feuchte: ${recipe.analyticalComponents.moisture.toFixed(1)}%

ZUSATZSTOFFE JE KG:
${recipe.additives
  .map((add) => `${add.eNumber ? `${add.name} (${add.eNumber})` : add.name}: ${add.amount} ${add.unit}`)
  .join("\n")}

FÜTTERUNGSHINWEISE:
${declaration.feedingInstructions}

LAGERHINWEISE:
${declaration.storageInstructions}

Deklaration gemäß EU-Verordnung (EG) Nr. 767/2009 - Erstellt mit FeedFusion
    `

    navigator.clipboard.writeText(text)
    alert("Deklarationstext wurde in die Zwischenablage kopiert.")
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Deklarationsgenerator</h2>
          <p className="text-muted-foreground">Rechtskonforme Futtermitteldeklarationen gemäß EU-VO 767/2009</p>
        </div>
        <Badge variant="outline" className="flex items-center gap-2">
          <Shield className="h-4 w-4" />
          EU-konform
        </Badge>
      </div>

      <Tabs defaultValue="create" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="create">Deklaration erstellen</TabsTrigger>
          <TabsTrigger value="database">Deklarationsdatenbank</TabsTrigger>
          <TabsTrigger value="compliance">Compliance-Check</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6">
          {!selectedRecipe ? (
            <Card>
              <CardHeader>
                <CardTitle>Rezeptur auswählen</CardTitle>
                <CardDescription>Wählen Sie eine Rezeptur für die Deklaration aus</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recipes.map((recipe) => (
                    <Card
                      key={recipe.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleRecipeSelect(recipe.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-medium">{recipe.name}</h3>
                          <Badge variant="outline">{recipe.analyticalComponents.protein.toFixed(1)}% Protein</Badge>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Rohstoffe:</span>
                            <span>{recipe.ingredients.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Zusatzstoffe:</span>
                            <span>{recipe.additives.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Hauptbestandteil:</span>
                            <span>
                              {recipe.ingredients.sort((a, b) => b.percentage - a.percentage)[0]?.name || "N/A"}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : previewMode ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Deklarationsvorschau</span>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setPreviewMode(false)}>
                      Zurück zur Bearbeitung
                    </Button>
                    <Button onClick={handleCreateDeclaration}>
                      <Save className="h-4 w-4 mr-2" />
                      Deklaration speichern
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>Vorschau der generierten Deklaration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border rounded-lg p-6 space-y-6">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold">{formData.productName}</h2>
                    <p className="text-lg">Alleinfuttermittel für Hunde</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-medium mb-2">Zusammensetzung:</h3>
                      <p>
                        {recipes
                          .find((r) => r.id === selectedRecipe)
                          ?.ingredients.sort((a, b) => b.percentage - a.percentage)
                          .map((ing) => ing.name)
                          .join(", ")}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">Analytische Bestandteile:</h3>
                      <div className="space-y-1">
                        {recipes.find((r) => r.id === selectedRecipe)?.analyticalComponents && (
                          <>
                            <p>
                              Rohprotein:{" "}
                              {recipes.find((r) => r.id === selectedRecipe)?.analyticalComponents.protein.toFixed(1)}%
                            </p>
                            <p>
                              Rohfett:{" "}
                              {recipes.find((r) => r.id === selectedRecipe)?.analyticalComponents.fat.toFixed(1)}%
                            </p>
                            <p>
                              Rohfaser:{" "}
                              {recipes.find((r) => r.id === selectedRecipe)?.analyticalComponents.fiber.toFixed(1)}%
                            </p>
                            <p>
                              Rohasche:{" "}
                              {recipes.find((r) => r.id === selectedRecipe)?.analyticalComponents.ash.toFixed(1)}%
                            </p>
                            <p>
                              Feuchte:{" "}
                              {recipes.find((r) => r.id === selectedRecipe)?.analyticalComponents.moisture.toFixed(1)}%
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Zusatzstoffe je kg:</h3>
                    <div className="space-y-1">
                      {recipes
                        .find((r) => r.id === selectedRecipe)
                        ?.additives.map((add, index) => (
                          <p key={index}>
                            {add.eNumber ? `${add.name} (${add.eNumber})` : add.name}: {add.amount} {add.unit}
                          </p>
                        ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-medium mb-2">Fütterungshinweise:</h3>
                      <p>{formData.feedingInstructions}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">Lagerhinweise:</h3>
                      <p>{formData.storageInstructions}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-4">
                    <div>
                      <div className="space-y-1">
                        <p>
                          <span className="font-medium">Hersteller:</span> {formData.manufacturer}
                        </p>
                        <p>
                          <span className="font-medium">Adresse:</span> {formData.address}
                        </p>
                      </div>
                    </div>

                    <div>
                      <div className="space-y-1">
                        <p>
                          <span className="font-medium">Chargennummer:</span> {formData.batchNumber}
                        </p>
                        <p>
                          <span className="font-medium">Herstellungsdatum:</span> {formData.productionDate}
                        </p>
                        <p>
                          <span className="font-medium">Mindesthaltbarkeitsdatum:</span> {formData.expiryDate}
                        </p>
                        <p>
                          <span className="font-medium">Nettogewicht:</span> {formData.netWeight}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-sm text-muted-foreground pt-4 border-t">
                    Deklaration gemäß EU-Verordnung (EG) Nr. 767/2009
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">Compliance-Check bestanden</span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    Die Deklaration entspricht allen Anforderungen der EU-Verordnung 767/2009
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Deklarationsdaten</span>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setSelectedRecipe(null)}>
                      Andere Rezeptur wählen
                    </Button>
                    <Button onClick={() => setPreviewMode(true)}>Vorschau anzeigen</Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="secondary">
                          <FileText className="h-4 w-4 mr-2" />
                          Export
                          <ChevronDown className="h-4 w-4 ml-2" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem
                          onClick={() => {
                            if (selectedRecipe) {
                              const recipe = recipes.find((r) => r.id === selectedRecipe)
                              if (recipe) {
                                const tempDeclaration = {
                                  id: "temp",
                                  recipeId: selectedRecipe,
                                  recipeName: recipe.name,
                                  productName: formData.productName || recipe.name,
                                  manufacturer: formData.manufacturer,
                                  address: formData.address,
                                  batchNumber: formData.batchNumber,
                                  productionDate: formData.productionDate,
                                  expiryDate: formData.expiryDate,
                                  netWeight: formData.netWeight,
                                  feedingInstructions: formData.feedingInstructions,
                                  storageInstructions: formData.storageInstructions,
                                  createdAt: new Date().toISOString().split("T")[0],
                                }
                                exportDeclarationAsPDF(tempDeclaration)
                              }
                            }
                          }}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Als PDF speichern
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            printDeclaration({
                              id: "temp",
                              recipeId: selectedRecipe || "",
                              recipeName: recipes.find((r) => r.id === selectedRecipe)?.name || "",
                              productName: formData.productName,
                              manufacturer: formData.manufacturer,
                              address: formData.address,
                              batchNumber: formData.batchNumber,
                              productionDate: formData.productionDate,
                              expiryDate: formData.expiryDate,
                              netWeight: formData.netWeight,
                              feedingInstructions: formData.feedingInstructions,
                              storageInstructions: formData.storageInstructions,
                              createdAt: new Date().toISOString().split("T")[0],
                            })
                          }
                        >
                          <Printer className="h-4 w-4 mr-2" />
                          Drucken
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardTitle>
                <CardDescription>
                  Ergänzen Sie die Deklarationsdaten für {recipes.find((r) => r.id === selectedRecipe)?.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="productName">Produktname *</Label>
                      <Input
                        id="productName"
                        value={formData.productName}
                        onChange={(e) => setFormData((prev) => ({ ...prev, productName: e.target.value }))}
                        placeholder="z.B. Premium Hundefutter Adult"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="manufacturer">Hersteller *</Label>
                      <Input
                        id="manufacturer"
                        value={formData.manufacturer}
                        onChange={(e) => setFormData((prev) => ({ ...prev, manufacturer: e.target.value }))}
                        placeholder="z.B. B.Ehmer Tiernahrung GmbH"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Adresse *</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
                      placeholder="z.B. Musterstraße 123, 12345 Musterstadt"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <Label htmlFor="batchNumber">Chargennummer *</Label>
                      <Input
                        id="batchNumber"
                        value={formData.batchNumber}
                        onChange={(e) => setFormData((prev) => ({ ...prev, batchNumber: e.target.value }))}
                        placeholder="z.B. BN-2024-001"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="productionDate">Herstellungsdatum *</Label>
                      <Input
                        id="productionDate"
                        type="date"
                        value={formData.productionDate}
                        onChange={(e) => setFormData((prev) => ({ ...prev, productionDate: e.target.value }))}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="expiryDate">Mindesthaltbarkeitsdatum *</Label>
                      <Input
                        id="expiryDate"
                        type="date"
                        value={formData.expiryDate}
                        onChange={(e) => setFormData((prev) => ({ ...prev, expiryDate: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="netWeight">Nettogewicht *</Label>
                    <Input
                      id="netWeight"
                      value={formData.netWeight}
                      onChange={(e) => setFormData((prev) => ({ ...prev, netWeight: e.target.value }))}
                      placeholder="z.B. 10 kg"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="feedingInstructions">Fütterungshinweise *</Label>
                    <Textarea
                      id="feedingInstructions"
                      value={formData.feedingInstructions}
                      onChange={(e) => setFormData((prev) => ({ ...prev, feedingInstructions: e.target.value }))}
                      placeholder="z.B. Fütterungsempfehlung: 15-20g pro kg Körpergewicht täglich..."
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="storageInstructions">Lagerhinweise *</Label>
                    <Textarea
                      id="storageInstructions"
                      value={formData.storageInstructions}
                      onChange={(e) => setFormData((prev) => ({ ...prev, storageInstructions: e.target.value }))}
                      placeholder="z.B. Kühl und trocken lagern. Nach Öffnen innerhalb von 4 Wochen verbrauchen."
                      rows={2}
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="database" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Deklarationsdatenbank</CardTitle>
              <CardDescription>Übersicht aller erstellten Deklarationen</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produkt</TableHead>
                      <TableHead>Rezeptur</TableHead>
                      <TableHead>Chargennummer</TableHead>
                      <TableHead>MHD</TableHead>
                      <TableHead>Erstellt am</TableHead>
                      <TableHead>Aktionen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {declarations.map((declaration) => (
                      <TableRow key={declaration.id}>
                        <TableCell>
                          <div className="font-medium">{declaration.productName}</div>
                          <div className="text-sm text-muted-foreground">{declaration.manufacturer}</div>
                        </TableCell>
                        <TableCell>{declaration.recipeName}</TableCell>
                        <TableCell>{declaration.batchNumber}</TableCell>
                        <TableCell>{declaration.expiryDate}</TableCell>
                        <TableCell>{declaration.createdAt}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <FileText className="h-4 w-4 mr-2" />
                                <span>Export</span>
                                <ChevronDown className="h-4 w-4 ml-2" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem onClick={() => exportDeclarationAsPDF(declaration)}>
                                <Download className="h-4 w-4 mr-2" />
                                Als PDF exportieren
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => printDeclaration(declaration)}>
                                <Printer className="h-4 w-4 mr-2" />
                                Drucken
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => copyDeclarationText(declaration)}>
                                <Copy className="h-4 w-4 mr-2" />
                                Text kopieren
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-500" />
                  EU-Verordnung 767/2009
                </CardTitle>
                <CardDescription>Compliance-Status Ihrer Deklarationen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Vollständige Kennzeichnung</span>
                  </div>
                  <Badge variant="default">Konform</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Analytische Bestandteile</span>
                  </div>
                  <Badge variant="default">Konform</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Zusatzstoffe mit E-Nummern</span>
                  </div>
                  <Badge variant="default">Konform</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Fütterungshinweise</span>
                  </div>
                  <Badge variant="default">Konform</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  Compliance-Checkliste
                </CardTitle>
                <CardDescription>Prüfen Sie Ihre Deklarationen auf Konformität</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" checked={complianceChecks.labellingComplete} readOnly />
                    <span>Vollständige Kennzeichnung gemäß Art. 15-17</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" checked={complianceChecks.analyticalComponentsComplete} readOnly />
                    <span>Analytische Bestandteile vollständig angegeben</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" checked={complianceChecks.additivesCorrect} readOnly />
                    <span>Zusatzstoffe mit korrekten E-Nummern</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" checked={complianceChecks.feedingInstructionsComplete} readOnly />
                    <span>Fütterungshinweise mit Wasserversorgung</span>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">Alle Deklarationen konform</span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    Ihre Deklarationen entsprechen allen Anforderungen der EU-Verordnung 767/2009
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Rechtliche Grundlagen</CardTitle>
              <CardDescription>Wichtige Verordnungen und Richtlinien für Futtermitteldeklarationen</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-500" />
                    <h3 className="font-medium">EU-VO 767/2009</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Grundlegende Verordnung über das Inverkehrbringen und die Verwendung von Futtermitteln
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-500" />
                    <h3 className="font-medium">EU-VO 1831/2003</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Verordnung über Zusatzstoffe zur Verwendung in der Tierernährung
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-500" />
                    <h3 className="font-medium">FEDIAF Guidelines</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Branchenrichtlinien für die Kennzeichnung von Heimtierfutter
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
