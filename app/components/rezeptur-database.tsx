"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Copy,
  Download,
  Filter,
  TrendingUp,
  DollarSign,
  Target,
  BarChart3,
} from "lucide-react"

interface Recipe {
  id: string
  name: string
  animalType: "dog" | "cat" | "horse" | "bird"
  lifeStage: "puppy" | "adult" | "senior"
  status: "active" | "draft" | "archived"
  createdDate: string
  lastModified: string
  version: string
  nutrition: {
    protein: number
    fat: number
    fiber: number
    ash: number
    energy: number
  }
  cost: number
  ingredients: number
  compliance: "compliant" | "warning" | "error"
  author: string
}

export default function RezepturDatabase() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAnimalType, setSelectedAnimalType] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [sortBy, setSortBy] = useState("lastModified")

  const [recipes] = useState<Recipe[]>([
    {
      id: "1",
      name: "Premium Hundefutter Adult",
      animalType: "dog",
      lifeStage: "adult",
      status: "active",
      createdDate: "2024-01-15",
      lastModified: "2024-01-20",
      version: "1.2",
      nutrition: {
        protein: 26.8,
        fat: 14.2,
        fiber: 3.1,
        ash: 7.8,
        energy: 3850,
      },
      cost: 2.89,
      ingredients: 7,
      compliance: "compliant",
      author: "Dr. Schmidt",
    },
    {
      id: "2",
      name: "Senior Hundefutter Light",
      animalType: "dog",
      lifeStage: "senior",
      status: "active",
      createdDate: "2024-01-10",
      lastModified: "2024-01-18",
      version: "2.1",
      nutrition: {
        protein: 22.5,
        fat: 8.5,
        fiber: 4.2,
        ash: 6.8,
        energy: 3200,
      },
      cost: 2.45,
      ingredients: 8,
      compliance: "compliant",
      author: "Dr. Müller",
    },
    {
      id: "3",
      name: "Welpenfutter Premium",
      animalType: "dog",
      lifeStage: "puppy",
      status: "draft",
      createdDate: "2024-01-22",
      lastModified: "2024-01-22",
      version: "0.8",
      nutrition: {
        protein: 32.0,
        fat: 18.5,
        fiber: 2.8,
        ash: 8.2,
        energy: 4100,
      },
      cost: 3.25,
      ingredients: 9,
      compliance: "warning",
      author: "Dr. Weber",
    },
    {
      id: "4",
      name: "Katzenfutter Indoor",
      animalType: "cat",
      lifeStage: "adult",
      status: "active",
      createdDate: "2024-01-08",
      lastModified: "2024-01-16",
      version: "1.5",
      nutrition: {
        protein: 35.2,
        fat: 12.8,
        fiber: 2.5,
        ash: 7.2,
        energy: 3900,
      },
      cost: 3.15,
      ingredients: 6,
      compliance: "compliant",
      author: "Dr. Fischer",
    },
    {
      id: "5",
      name: "Pferdefutter Sport",
      animalType: "horse",
      lifeStage: "adult",
      status: "archived",
      createdDate: "2023-12-15",
      lastModified: "2024-01-05",
      version: "3.0",
      nutrition: {
        protein: 14.5,
        fat: 4.2,
        fiber: 18.5,
        ash: 8.8,
        energy: 2800,
      },
      cost: 1.85,
      ingredients: 12,
      compliance: "compliant",
      author: "Dr. Wagner",
    },
  ])

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch =
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesAnimalType = selectedAnimalType === "all" || recipe.animalType === selectedAnimalType
    const matchesStatus = selectedStatus === "all" || recipe.status === selectedStatus
    return matchesSearch && matchesAnimalType && matchesStatus
  })

  const sortedRecipes = [...filteredRecipes].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name)
      case "lastModified":
        return new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime()
      case "cost":
        return a.cost - b.cost
      case "protein":
        return b.nutrition.protein - a.nutrition.protein
      default:
        return 0
    }
  })

  const getAnimalTypeLabel = (type: string) => {
    switch (type) {
      case "dog":
        return "Hund"
      case "cat":
        return "Katze"
      case "horse":
        return "Pferd"
      case "bird":
        return "Vogel"
      default:
        return type
    }
  }

  const getLifeStageLabel = (stage: string) => {
    switch (stage) {
      case "puppy":
        return "Welpe"
      case "adult":
        return "Adult"
      case "senior":
        return "Senior"
      default:
        return stage
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Aktiv"
      case "draft":
        return "Entwurf"
      case "archived":
        return "Archiviert"
      default:
        return status
    }
  }

  const duplicateRecipe = (recipeId: string) => {
    alert(`Rezeptur ${recipeId} wird dupliziert... (Demo-Funktion)`)
  }

  const exportRecipe = (recipeId: string) => {
    alert(`Rezeptur ${recipeId} wird exportiert... (Demo-Funktion)`)
  }

  const deleteRecipe = (recipeId: string) => {
    if (confirm("Sind Sie sicher, dass Sie diese Rezeptur löschen möchten?")) {
      alert(`Rezeptur ${recipeId} wurde gelöscht... (Demo-Funktion)`)
    }
  }

  // Statistics
  const stats = {
    total: recipes.length,
    active: recipes.filter((r) => r.status === "active").length,
    draft: recipes.filter((r) => r.status === "draft").length,
    avgCost: recipes.reduce((sum, r) => sum + r.cost, 0) / recipes.length,
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold">Rezeptur-Datenbank</h3>
          <p className="text-muted-foreground">Übersicht und Verwaltung aller Rezepturen</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Neue Rezeptur
        </Button>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Übersicht</TabsTrigger>
          <TabsTrigger value="analytics">Analytik</TabsTrigger>
          <TabsTrigger value="comparison">Vergleich</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Gesamt Rezepturen</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.total}</div>
                <p className="text-xs text-muted-foreground">Alle Rezepturen</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Aktive Rezepturen</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.active}</div>
                <p className="text-xs text-muted-foreground">In Produktion</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Entwürfe</CardTitle>
                <Edit className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.draft}</div>
                <p className="text-xs text-muted-foreground">In Entwicklung</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Ø Kosten</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.avgCost.toFixed(2)} €</div>
                <p className="text-xs text-muted-foreground">pro kg</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filter und Suche
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <Label htmlFor="search">Suchen</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Rezeptur oder Autor..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="animalType">Tierart</Label>
                  <select
                    id="animalType"
                    value={selectedAnimalType}
                    onChange={(e) => setSelectedAnimalType(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="all">Alle Tierarten</option>
                    <option value="dog">Hund</option>
                    <option value="cat">Katze</option>
                    <option value="horse">Pferd</option>
                    <option value="bird">Vogel</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="status">Status</Label>
                  <select
                    id="status"
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="all">Alle Status</option>
                    <option value="active">Aktiv</option>
                    <option value="draft">Entwurf</option>
                    <option value="archived">Archiviert</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="sortBy">Sortieren nach</Label>
                  <select
                    id="sortBy"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="lastModified">Zuletzt geändert</option>
                    <option value="name">Name</option>
                    <option value="cost">Kosten</option>
                    <option value="protein">Protein</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recipe Table */}
          <Card>
            <CardHeader>
              <CardTitle>Rezepturen ({sortedRecipes.length})</CardTitle>
              <CardDescription>Übersicht aller gefilterten Rezepturen</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rezeptur</TableHead>
                      <TableHead>Tierart</TableHead>
                      <TableHead>Nährwerte</TableHead>
                      <TableHead>Kosten</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Zuletzt geändert</TableHead>
                      <TableHead>Aktionen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedRecipes.map((recipe) => (
                      <TableRow key={recipe.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{recipe.name}</div>
                            <div className="text-sm text-muted-foreground">
                              v{recipe.version} • {recipe.ingredients} Zutaten • {recipe.author}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <Badge variant="outline">{getAnimalTypeLabel(recipe.animalType)}</Badge>
                            <div className="text-xs text-muted-foreground mt-1">
                              {getLifeStageLabel(recipe.lifeStage)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm space-y-1">
                            <div>Protein: {recipe.nutrition.protein.toFixed(1)}%</div>
                            <div>Fett: {recipe.nutrition.fat.toFixed(1)}%</div>
                            <div>Energie: {recipe.nutrition.energy} kcal/kg</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{recipe.cost.toFixed(2)} €/kg</div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Badge
                              variant={
                                recipe.status === "active"
                                  ? "default"
                                  : recipe.status === "draft"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {getStatusLabel(recipe.status)}
                            </Badge>
                            <div>
                              <Badge
                                variant={
                                  recipe.compliance === "compliant"
                                    ? "default"
                                    : recipe.compliance === "warning"
                                      ? "secondary"
                                      : "destructive"
                                }
                                className="text-xs"
                              >
                                {recipe.compliance === "compliant"
                                  ? "Konform"
                                  : recipe.compliance === "warning"
                                    ? "Warnung"
                                    : "Fehler"}
                              </Badge>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{new Date(recipe.lastModified).toLocaleDateString("de-DE")}</div>
                            <div className="text-muted-foreground">
                              {new Date(recipe.lastModified).toLocaleTimeString("de-DE", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm" title="Anzeigen">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" title="Bearbeiten">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              title="Duplizieren"
                              onClick={() => duplicateRecipe(recipe.id)}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              title="Exportieren"
                              onClick={() => exportRecipe(recipe.id)}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" title="Löschen" onClick={() => deleteRecipe(recipe.id)}>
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

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Nährwert-Verteilung</CardTitle>
                <CardDescription>Durchschnittliche Nährwerte aller aktiven Rezepturen</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Rohprotein</span>
                    <span className="font-medium">
                      {(
                        recipes.filter((r) => r.status === "active").reduce((sum, r) => sum + r.nutrition.protein, 0) /
                        recipes.filter((r) => r.status === "active").length
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Rohfett</span>
                    <span className="font-medium">
                      {(
                        recipes.filter((r) => r.status === "active").reduce((sum, r) => sum + r.nutrition.fat, 0) /
                        recipes.filter((r) => r.status === "active").length
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Rohfaser</span>
                    <span className="font-medium">
                      {(
                        recipes.filter((r) => r.status === "active").reduce((sum, r) => sum + r.nutrition.fiber, 0) /
                        recipes.filter((r) => r.status === "active").length
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Energie</span>
                    <span className="font-medium">
                      {Math.round(
                        recipes.filter((r) => r.status === "active").reduce((sum, r) => sum + r.nutrition.energy, 0) /
                          recipes.filter((r) => r.status === "active").length,
                      )}{" "}
                      kcal/kg
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Kostenanalyse</CardTitle>
                <CardDescription>Kostenverteilung nach Tierart</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["dog", "cat", "horse", "bird"].map((animalType) => {
                    const typeRecipes = recipes.filter((r) => r.animalType === animalType && r.status === "active")
                    const avgCost =
                      typeRecipes.length > 0 ? typeRecipes.reduce((sum, r) => sum + r.cost, 0) / typeRecipes.length : 0
                    return (
                      <div key={animalType} className="flex justify-between items-center">
                        <span>{getAnimalTypeLabel(animalType)}</span>
                        <span className="font-medium">{avgCost.toFixed(2)} €/kg</span>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rezeptur-Vergleich</CardTitle>
              <CardDescription>Vergleichen Sie bis zu 3 Rezepturen miteinander</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Vergleichsfunktion</h3>
                <p className="text-muted-foreground mb-4">
                  Wählen Sie Rezepturen aus der Tabelle aus, um sie miteinander zu vergleichen
                </p>
                <Button variant="outline">Vergleich starten</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
