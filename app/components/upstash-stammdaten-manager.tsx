"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2, X } from "lucide-react"

interface Ingredient {
  id: string
  name: string
  category: string
  type: string
  protein: number
  fat: number
  fiber: number
  ash: number
  moisture: number
  price: number
  supplier: string
  status: string
  created_at: string
  updated_at: string
}

export default function UpstashStammdatenManager() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    category: "Proteinquelle",
    type: "Einzelfuttermittel",
    protein: "",
    fat: "",
    fiber: "",
    ash: "",
    moisture: "",
    price: "",
    supplier: "",
  })

  useEffect(() => {
    loadIngredients()
  }, [])

  const loadIngredients = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/ingredients")
      if (!response.ok) throw new Error("Fehler beim Laden")
      const data = await response.json()
      setIngredients(data)
      setError(null)
    } catch (err) {
      setError("Fehler beim Laden der Rohstoffe")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)

      const ingredientData = {
        name: formData.name,
        category: formData.category,
        type: formData.type,
        protein: Number.parseFloat(formData.protein) || 0,
        fat: Number.parseFloat(formData.fat) || 0,
        fiber: Number.parseFloat(formData.fiber) || 0,
        ash: Number.parseFloat(formData.ash) || 0,
        moisture: Number.parseFloat(formData.moisture) || 0,
        price: Number.parseFloat(formData.price) || 0,
        supplier: formData.supplier,
        status: "active",
      }

      const response = await fetch("/api/ingredients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ingredientData),
      })

      if (!response.ok) throw new Error("Fehler beim Speichern")

      setSuccess("Rohstoff erfolgreich hinzugefügt!")
      setFormData({
        name: "",
        category: "Proteinquelle",
        type: "Einzelfuttermittel",
        protein: "",
        fat: "",
        fiber: "",
        ash: "",
        moisture: "",
        price: "",
        supplier: "",
      })
      setShowAddForm(false)
      setTimeout(() => setSuccess(null), 3000)
      await loadIngredients()
    } catch (err) {
      setError("Fehler beim Hinzufügen des Rohstoffs")
      setTimeout(() => setError(null), 3000)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Sind Sie sicher, dass Sie diesen Rohstoff löschen möchten?")) return

    try {
      setLoading(true)
      const response = await fetch(`/api/ingredients/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Fehler beim Löschen")

      setSuccess("Rohstoff erfolgreich gelöscht!")
      setTimeout(() => setSuccess(null), 3000)
      await loadIngredients()
    } catch (err) {
      setError("Fehler beim Löschen des Rohstoffs")
      setTimeout(() => setError(null), 3000)
      console.error(err)
    } finally {
      setLoading(false)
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
    "Proteinquelle",
    "Kohlenhydratquelle",
    "Fettquelle",
    "Zusatzstoff",
    "Vitamin-Premix",
    "Mineral-Premix",
  ]

  if (loading && ingredients.length === 0) {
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
          <h2 className="text-3xl font-bold">Stammdatenverwaltung</h2>
          <p className="text-muted-foreground">Rohstoffe mit Upstash Redis verwalten</p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Rohstoff hinzufügen
        </Button>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-800 rounded-md p-4">{error}</div>}

      {success && <div className="bg-green-50 border border-green-200 text-green-800 rounded-md p-4">{success}</div>}

      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Neuen Rohstoff hinzufügen
              <Button variant="ghost" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <Label htmlFor="supplier">Lieferant</Label>
                  <Input
                    id="supplier"
                    value={formData.supplier}
                    onChange={(e) => setFormData((prev) => ({ ...prev, supplier: e.target.value }))}
                    placeholder="z.B. B.Ehmer"
                  />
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
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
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
                    <option value="Premix">Premix</option>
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

              <div className="flex gap-4">
                <Button type="submit" disabled={loading}>
                  {loading ? "Wird gespeichert..." : "Rohstoff speichern"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                  Abbrechen
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Rohstoffdatenbank ({filteredIngredients.length} Einträge)
          </CardTitle>
          <CardDescription>Live-Daten aus Upstash Redis</CardDescription>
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
              <Label htmlFor="category-filter">Kategorie</Label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="all">Alle Kategorien</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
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
                  <TableHead>Rohasche %</TableHead>
                  <TableHead>Feuchte %</TableHead>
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
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(ingredient.id)}
                          disabled={loading}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredIngredients.length === 0 && !loading && (
            <div className="text-center py-8 text-muted-foreground">
              Keine Rohstoffe gefunden. Legen Sie den ersten Rohstoff an!
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
