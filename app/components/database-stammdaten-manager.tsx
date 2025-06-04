"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Edit, Trash2, Eye, Save } from "lucide-react"
import { createIngredientAction, deleteIngredientAction } from "@/app/actions/ingredient-actions"
import { getIngredients, searchIngredients, type Ingredient } from "@/lib/database"

export default function DatabaseStammdatenManager() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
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

  useEffect(() => {
    loadIngredients()
  }, [])

  const loadIngredients = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getIngredients()
      setIngredients(data)
    } catch (error) {
      console.error("Error loading ingredients:", error)
      setError("Fehler beim Laden der Rohstoffe. Bitte versuchen Sie es später erneut.")
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await searchIngredients(searchTerm, selectedCategory)
      setIngredients(data)
    } catch (error) {
      console.error("Error searching ingredients:", error)
      setError("Fehler bei der Suche. Bitte versuchen Sie es später erneut.")
    } finally {
      setLoading(false)
    }
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const formDataObj = new FormData()
    formDataObj.append("name", formData.name)
    formDataObj.append("type", formData.type)
    formDataObj.append("category", formData.category)
    formDataObj.append("protein", formData.protein)
    formDataObj.append("fat", formData.fat)
    formDataObj.append("fiber", formData.fiber)
    formDataObj.append("ash", formData.ash)
    formDataObj.append("moisture", formData.moisture)
    formDataObj.append("energy", formData.energy)
    formDataObj.append("price", formData.price)
    formDataObj.append("supplier", formData.supplier)

    try {
      const result = await createIngredientAction(formDataObj)

      if (result.success) {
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
        loadIngredients()
      } else {
        setError(result.error)
      }
    } catch (error) {
      console.error("Error creating ingredient:", error)
      setError("Fehler beim Erstellen des Rohstoffs. Bitte versuchen Sie es später erneut.")
    }
  }

  const handleDelete = async (id: number) => {
    if (confirm("Sind Sie sicher, dass Sie diesen Rohstoff löschen möchten?")) {
      try {
        const result = await deleteIngredientAction(id)
        if (result.success) {
          loadIngredients()
        } else {
          setError(result.error)
        }
      } catch (error) {
        console.error("Error deleting ingredient:", error)
        setError("Fehler beim Löschen des Rohstoffs. Bitte versuchen Sie es später erneut.")
      }
    }
  }

  const categories = [
    "all",
    "Proteinquelle",
    "Kohlenhydratquelle",
    "Fettquelle",
    "Zusatzstoff",
    "Vitamin-Premix",
    "Mineral-Premix",
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Lade Rohstoffe...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Stammdatenverwaltung (Datenbank)</h2>
          <p className="text-muted-foreground">Rohstoffe in der Neon-Datenbank verwalten</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Rohstoff anlegen
          </Button>
        </div>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-800 rounded-md p-4 mb-4">{error}</div>}

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Neuen Rohstoff anlegen</CardTitle>
            <CardDescription>Rohstoff in der Datenbank speichern</CardDescription>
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
                      placeholder="B.Ehmer"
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
                      placeholder="z.B. 65,0"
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
                      placeholder="z.B. 12,0"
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
                      placeholder="z.B. 2,5"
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
                      placeholder="z.B. 15,0"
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
                      placeholder="z.B. 8,0"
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
                      placeholder="z.B. 2,45"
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
          <CardTitle className="flex items-center gap-2">Rohstoffdatenbank ({ingredients.length} Einträge)</CardTitle>
          <CardDescription>Live-Daten aus der Neon PostgreSQL-Datenbank</CardDescription>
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
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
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
            <div className="flex items-end">
              <Button onClick={handleSearch}>
                <Search className="h-4 w-4 mr-2" />
                Suchen
              </Button>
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
                  <TableHead>Rohasche %</TableHead>
                  <TableHead>Feuchte %</TableHead>
                  <TableHead>Preis €/kg</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Aktionen</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ingredients.map((ingredient) => (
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
                    <TableCell>{ingredient.ash.toFixed(1)}</TableCell>
                    <TableCell>{ingredient.moisture.toFixed(1)}</TableCell>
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

          {ingredients.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Keine Rohstoffe gefunden. Legen Sie den ersten Rohstoff an!
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
