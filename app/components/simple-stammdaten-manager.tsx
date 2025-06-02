"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Edit, Trash2, Eye, Save, AlertTriangle } from "lucide-react"

interface Ingredient {
  id: number
  name: string
  category: string
  type: string
  protein: number
  fat: number
  fiber: number
  ash: number
  moisture: number
  energy: number
  price: number
  supplier: string
  status: string
}

export default function SimpleStammdatenManager() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    {
      id: 1,
      name: "Hühnerfleischmehl",
      category: "Proteinquelle",
      type: "Einzelfuttermittel",
      protein: 65.0,
      fat: 12.0,
      fiber: 2.5,
      ash: 15.0,
      moisture: 8.0,
      energy: 4200,
      price: 2.45,
      supplier: "Premium Protein GmbH",
      status: "active",
    },
    {
      id: 2,
      name: "Reis",
      category: "Kohlenhydratquelle",
      type: "Einzelfuttermittel",
      protein: 7.5,
      fat: 0.8,
      fiber: 1.2,
      ash: 1.5,
      moisture: 12.0,
      energy: 3800,
      price: 0.85,
      supplier: "Getreide AG",
      status: "active",
    },
    {
      id: 3,
      name: "Lachsöl",
      category: "Fettquelle",
      type: "Einzelfuttermittel",
      protein: 0.0,
      fat: 99.5,
      fiber: 0.0,
      ash: 0.0,
      moisture: 0.5,
      energy: 9000,
      price: 8.5,
      supplier: "Marine Oils Ltd",
      status: "active",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    type: "Einzelfuttermittel",
    category: "Proteinquelle",
    protein: "",
    fat: "",
    fiber: "",
    ash: "",
    moisture: "",
    energy: "",
    price: "",
    supplier: "",
  })

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newIngredient: Ingredient = {
      id: Date.now(),
      name: formData.name,
      category: formData.category,
      type: formData.type,
      protein: Number.parseFloat(formData.protein) || 0,
      fat: Number.parseFloat(formData.fat) || 0,
      fiber: Number.parseFloat(formData.fiber) || 0,
      ash: Number.parseFloat(formData.ash) || 0,
      moisture: Number.parseFloat(formData.moisture) || 0,
      energy: Number.parseFloat(formData.energy) || 0,
      price: Number.parseFloat(formData.price) || 0,
      supplier: formData.supplier || "Manuell erfasst",
      status: "active",
    }

    setIngredients((prev) => [...prev, newIngredient])

    // Reset form
    setFormData({
      name: "",
      type: "Einzelfuttermittel",
      category: "Proteinquelle",
      protein: "",
      fat: "",
      fiber: "",
      ash: "",
      moisture: "",
      energy: "",
      price: "",
      supplier: "",
    })
    setShowForm(false)
  }

  const handleDelete = (id: number) => {
    if (confirm("Sind Sie sicher, dass Sie diesen Rohstoff löschen möchten?")) {
      setIngredients((prev) => prev.filter((ing) => ing.id !== id))
    }
  }

  const filteredIngredients = ingredients.filter((ingredient) => {
    const matchesSearch =
      ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ingredient.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || ingredient.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categories = [
    "all",
    "Proteinquelle",
    "Kohlenhydratquelle",
    "Fettquelle",
    "Zusatzstoff",
    "Vitamin-Premix",
    "Mineral-Premix",
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Stammdatenverwaltung</h2>
          <p className="text-muted-foreground">Rohstoffe verwalten (lokale Demo-Version)</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Rohstoff anlegen
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            Demo-Modus
          </CardTitle>
          <CardDescription>
            Datenbank-Verbindung wird eingerichtet. Aktuell werden Daten lokal gespeichert.
          </CardDescription>
        </CardHeader>
      </Card>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Neuen Rohstoff anlegen</CardTitle>
            <CardDescription>Rohstoff zur lokalen Liste hinzufügen</CardDescription>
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
                      onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value }))}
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
                    <Label htmlFor="category">Kategorie *</Label>
                    <select
                      id="category"
                      value={formData.category}
                      onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      required
                    >
                      <option value="Proteinquelle">Proteinquelle</option>
                      <option value="Kohlenhydratquelle">Kohlenhydratquelle</option>
                      <option value="Fettquelle">Fettquelle</option>
                      <option value="Zusatzstoff">Zusatzstoff</option>
                      <option value="Vitamin-Premix">Vitamin-Premix</option>
                      <option value="Mineral-Premix">Mineral-Premix</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="supplier">Lieferant</Label>
                    <Input
                      id="supplier"
                      value={formData.supplier}
                      onChange={(e) => setFormData((prev) => ({ ...prev, supplier: e.target.value }))}
                      placeholder="z.B. Premium Protein GmbH"
                    />
                  </div>
                </div>

                <div className="space-y-4">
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

              <div className="flex gap-4">
                <Button type="submit">
                  <Save className="h-4 w-4 mr-2" />
                  Rohstoff speichern
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Abbrechen
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Rohstoffdatenbank ({filteredIngredients.length} Einträge)</CardTitle>
          <CardDescription>Lokale Demo-Daten - werden bei Reload zurückgesetzt</CardDescription>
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
                  <TableHead>Kategorie</TableHead>
                  <TableHead>Protein %</TableHead>
                  <TableHead>Fett %</TableHead>
                  <TableHead>Preis €/kg</TableHead>
                  <TableHead>Status</TableHead>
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
                      <Badge variant="outline">{ingredient.category}</Badge>
                    </TableCell>
                    <TableCell>{ingredient.protein.toFixed(1)}</TableCell>
                    <TableCell>{ingredient.fat.toFixed(1)}</TableCell>
                    <TableCell>{ingredient.price.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={ingredient.status === "active" ? "default" : "secondary"}>
                        {ingredient.status === "active" ? "Aktiv" : "Inaktiv"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(ingredient.id)}>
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
    </div>
  )
}
