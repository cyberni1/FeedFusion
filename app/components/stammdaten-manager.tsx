"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Upload, CheckCircle, Search, Plus, Edit, Trash2, Eye, Save } from "lucide-react"

// Füge den Datenbank-Status-Badge hinzu
import DbStatusBadge from "./db-status-badge"

interface Ingredient {
  id: string
  name: string
  category: string
  type: "Einzelfuttermittel" | "Futtermittelzusatzstoff" | "Einzelfuttermischung" | "Premix" | "Vitamin-Premix"
  protein: number
  fat: number
  fiber: number
  ash: number
  moisture: number
  price: number
  supplier: string
  status: "active" | "pending" | "inactive"
  lastUpdated: string
}

interface RawMaterialForm {
  name: string
  type: "Einzelfuttermittel" | "Futtermittelzusatzstoff" | "Einzelfuttermischung" | "Premix" | "Vitamin-Premix"
  protein: string
  fat: string
  fiber: string
  ash: string
  moisture: string
  price: string
}

export default function StammdatenManager() {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<RawMaterialForm>({
    name: "",
    type: "Einzelfuttermittel",
    protein: "",
    fat: "",
    fiber: "",
    ash: "",
    moisture: "",
    price: "",
  })

  const [ingredients, setIngredients] = useState<Ingredient[]>([
    {
      id: "1",
      name: "Hühnerfleischmehl",
      category: "Proteinquelle",
      type: "Einzelfuttermittel",
      protein: 65.0,
      fat: 12.0,
      fiber: 2.5,
      ash: 15.0,
      moisture: 8.0,
      price: 2.45,
      supplier: "B.Ehmer",
      status: "active",
      lastUpdated: "2024-01-15",
    },
    {
      id: "2",
      name: "Reis",
      category: "Kohlenhydratquelle",
      type: "Einzelfuttermittel",
      protein: 7.5,
      fat: 0.8,
      fiber: 1.2,
      ash: 1.5,
      moisture: 12.0,
      price: 0.85,
      supplier: "B.Ehmer",
      status: "active",
      lastUpdated: "2024-01-14",
    },
    {
      id: "3",
      name: "Vitamin E Premix",
      category: "Zusatzstoff",
      type: "Vitamin-Premix",
      protein: 0.0,
      fat: 0.0,
      fiber: 0.0,
      ash: 95.0,
      moisture: 5.0,
      price: 45.5,
      supplier: "B.Ehmer",
      status: "active",
      lastUpdated: "2024-01-16",
    },
  ])

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate PDF analysis progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          // Auto-fill form with extracted data
          setFormData({
            name: "Bio-Lammfleischmehl",
            type: "Einzelfuttermittel",
            protein: "68.5",
            fat: "10.2",
            fiber: "2.1",
            ash: "12.8",
            moisture: "6.4",
            price: "3.20",
          })
          setShowForm(true)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newIngredient: Ingredient = {
      id: Date.now().toString(),
      name: formData.name,
      category: getCategoryFromType(formData.type),
      type: formData.type,
      protein: Number.parseFloat(formData.protein) || 0,
      fat: Number.parseFloat(formData.fat) || 0,
      fiber: Number.parseFloat(formData.fiber) || 0,
      ash: Number.parseFloat(formData.ash) || 0,
      moisture: Number.parseFloat(formData.moisture) || 0,
      price: Number.parseFloat(formData.price) || 0,
      supplier: "Manuell erfasst",
      status: "active",
      lastUpdated: new Date().toISOString().split("T")[0],
    }

    setIngredients((prev) => [...prev, newIngredient])

    // Reset form
    setFormData({
      name: "",
      type: "Einzelfuttermittel",
      protein: "",
      fat: "",
      fiber: "",
      ash: "",
      moisture: "",
      price: "",
    })
    setShowForm(false)
    setUploadProgress(0)
  }

  const getCategoryFromType = (type: string): string => {
    switch (type) {
      case "Einzelfuttermittel":
        return "Rohstoff"
      case "Futtermittelzusatzstoff":
        return "Zusatzstoff"
      case "Einzelfuttermischung":
        return "Mischung"
      case "Premix":
        return "Premix"
      case "Vitamin-Premix":
        return "Vitamin-Premix"
      default:
        return "Sonstiges"
    }
  }

  const filteredIngredients = ingredients.filter((ingredient) => {
    const matchesSearch =
      ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ingredient.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || ingredient.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categories = ["all", ...Array.from(new Set(ingredients.map((i) => i.category)))]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Stammdatenverwaltung</h2>
          <p className="text-muted-foreground">Rohstoffe anlegen und verwalten</p>
        </div>
        <div className="flex items-center gap-4">
          <DbStatusBadge />
          <Button className="flex items-center gap-2" onClick={() => setShowForm(true)}>
            <Plus className="h-4 w-4" />
            Rohstoff anlegen
          </Button>
        </div>
      </div>

      <Tabs defaultValue="create" className="space-y-6">
        <TabsList>
          <TabsTrigger value="create">Rohstoff anlegen</TabsTrigger>
          <TabsTrigger value="database">Rohstoffdatenbank</TabsTrigger>
          <TabsTrigger value="analysis">Analyseergebnisse</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6">
          {!showForm ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Neuen Rohstoff anlegen
                </CardTitle>
                <CardDescription>Wählen Sie eine Methode zur Erfassung des Rohstoffs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowForm(true)}>
                    <CardContent className="p-6 text-center">
                      <Plus className="h-12 w-12 mx-auto text-blue-500 mb-4" />
                      <h3 className="text-lg font-medium mb-2">Manuell erfassen</h3>
                      <p className="text-sm text-muted-foreground">Rohstoffdaten direkt in das Formular eingeben</p>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6 text-center">
                      <Upload className="h-12 w-12 mx-auto text-green-500 mb-4" />
                      <h3 className="text-lg font-medium mb-2">PDF hochladen</h3>
                      <p className="text-sm text-muted-foreground">Produktdatenblatt automatisch analysieren lassen</p>
                      <Input type="file" accept=".pdf" onChange={handleFileUpload} className="mt-4" />
                    </CardContent>
                  </Card>
                </div>

                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Analysiere PDF...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} className="w-full" />
                    <p className="text-xs text-muted-foreground">Extrahiere Nährwerte und Produktinformationen</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Rohstoff-Daten erfassen</CardTitle>
                <CardDescription>
                  {uploadProgress === 100
                    ? "Daten aus PDF extrahiert - bitte prüfen und ergänzen"
                    : "Geben Sie die Rohstoffdaten ein"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name">Rohstoffbezeichnung *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="z.B. Hühnerfleischmehl"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="type">Typ *</Label>
                        <select
                          id="type"
                          value={formData.type}
                          onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value as any }))}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                          required
                        >
                          <option value="Einzelfuttermittel">Einzelfuttermittel</option>
                          <option value="Futtermittelzusatzstoff">Futtermittelzusatzstoff</option>
                          <option value="Einzelfuttermischung">Einzelfuttermischung</option>
                          <option value="Premix">Premix</option>
                          <option value="Vitamin-Premix">Vitamin-Premix</option>
                        </select>
                      </div>

                      <div>
                        <Label htmlFor="protein">Rohprotein (%)</Label>
                        <Input
                          id="protein"
                          type="number"
                          step="0.1"
                          value={formData.protein}
                          onChange={(e) => setFormData((prev) => ({ ...prev, protein: e.target.value }))}
                          placeholder="z.B. 65.0"
                        />
                      </div>

                      <div>
                        <Label htmlFor="fat">Rohfett (%)</Label>
                        <Input
                          id="fat"
                          type="number"
                          step="0.1"
                          value={formData.fat}
                          onChange={(e) => setFormData((prev) => ({ ...prev, fat: e.target.value }))}
                          placeholder="z.B. 12.0"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="fiber">Rohfaser (%)</Label>
                        <Input
                          id="fiber"
                          type="number"
                          step="0.1"
                          value={formData.fiber}
                          onChange={(e) => setFormData((prev) => ({ ...prev, fiber: e.target.value }))}
                          placeholder="z.B. 2.5"
                        />
                      </div>

                      <div>
                        <Label htmlFor="ash">Rohasche (%)</Label>
                        <Input
                          id="ash"
                          type="number"
                          step="0.1"
                          value={formData.ash}
                          onChange={(e) => setFormData((prev) => ({ ...prev, ash: e.target.value }))}
                          placeholder="z.B. 15.0"
                        />
                      </div>

                      <div>
                        <Label htmlFor="moisture">Feuchte (%)</Label>
                        <Input
                          id="moisture"
                          type="number"
                          step="0.1"
                          value={formData.moisture}
                          onChange={(e) => setFormData((prev) => ({ ...prev, moisture: e.target.value }))}
                          placeholder="z.B. 8.0"
                        />
                      </div>

                      <div>
                        <Label htmlFor="price">Einkaufspreis/kg (€)</Label>
                        <Input
                          id="price"
                          type="number"
                          step="0.01"
                          value={formData.price}
                          onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                          placeholder="z.B. 2.45"
                        />
                      </div>
                    </div>
                  </div>

                  {uploadProgress === 100 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-green-800">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">Daten aus PDF extrahiert</span>
                      </div>
                      <p className="text-sm text-green-700 mt-1">
                        Bitte prüfen Sie die automatisch erfassten Werte und ergänzen Sie fehlende Informationen
                      </p>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <Button type="submit" className="flex items-center gap-2">
                      <Save className="h-4 w-4" />
                      Rohstoff speichern
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowForm(false)
                        setUploadProgress(0)
                        setFormData({
                          name: "",
                          type: "Einzelfuttermittel",
                          protein: "",
                          fat: "",
                          fiber: "",
                          ash: "",
                          moisture: "",
                          price: "",
                        })
                      }}
                    >
                      Abbrechen
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="database" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rohstoffdatenbank</CardTitle>
              <CardDescription>Übersicht aller erfassten Rohstoffe und deren Nährwerte</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <Label htmlFor="search">Suchen</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Rohstoff oder Lieferant suchen..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="category">Kategorie</Label>
                  <select
                    id="category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat === "all" ? "Alle Kategorien" : cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rohstoff</TableHead>
                      <TableHead>Typ</TableHead>
                      <TableHead>Protein %</TableHead>
                      <TableHead>Fett %</TableHead>
                      <TableHead>Preis €/kg</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Rohasche %</TableHead>
                      <TableHead>Feuchte %</TableHead>
                      <TableHead>Aktionen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredIngredients.map((ingredient) => (
                      <TableRow key={ingredient.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{ingredient.name}</div>
                            <div className="text-sm text-muted-foreground">{ingredient.supplier}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{ingredient.type}</Badge>
                        </TableCell>
                        <TableCell>{ingredient.protein.toFixed(1)}</TableCell>
                        <TableCell>{ingredient.fat.toFixed(1)}</TableCell>
                        <TableCell>{ingredient.price.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              ingredient.status === "active"
                                ? "default"
                                : ingredient.status === "pending"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {ingredient.status === "active"
                              ? "Aktiv"
                              : ingredient.status === "pending"
                                ? "Ausstehend"
                                : "Inaktiv"}
                          </Badge>
                        </TableCell>
                        <TableCell>{ingredient.ash.toFixed(1)}</TableCell>
                        <TableCell>{ingredient.moisture.toFixed(1)}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Analysestatus</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Erfolgreich analysiert</span>
                    <Badge variant="default">{ingredients.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Ausstehende Analysen</span>
                    <Badge variant="secondary">0</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Fehlerhafte Analysen</span>
                    <Badge variant="destructive">0</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Datenqualität</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Vollständigkeit</span>
                      <span>96%</span>
                    </div>
                    <Progress value={96} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Aktualität</span>
                      <span>89%</span>
                    </div>
                    <Progress value={89} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Validierung</span>
                      <span>100%</span>
                    </div>
                    <Progress value={100} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Letzte Aktivitäten</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Vitamin E Premix hinzugefügt von B.Ehmer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Hühnerfleischmehl aktualisiert von B.Ehmer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Reis Daten validiert von B.Ehmer</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
