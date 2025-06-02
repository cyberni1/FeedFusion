"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Database,
  Calculator,
  Eye,
  Edit,
  Copy,
  Download,
  Filter,
  X,
  FileText,
  Euro,
  Target,
  Clock,
} from "lucide-react"
import { searchIngredients, type Ingredient } from "@/lib/database"

interface SearchResult {
  id: string
  type: "ingredient" | "recipe"
  name: string
  category?: string
  description: string
  metadata: any
  relevance: number
}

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

export default function GlobalSearch() {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("relevance")
  const [showAdvanced, setShowAdvanced] = useState(false)

  // Demo-Rezepturen (in einer echten App würden diese aus der Datenbank kommen)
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
      nutrition: { protein: 26.8, fat: 14.2, fiber: 3.1, ash: 7.8, energy: 3850 },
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
      nutrition: { protein: 22.5, fat: 8.5, fiber: 4.2, ash: 6.8, energy: 3200 },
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
      nutrition: { protein: 32.0, fat: 18.5, fiber: 2.8, ash: 8.2, energy: 4100 },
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
      nutrition: { protein: 35.2, fat: 12.8, fiber: 2.5, ash: 7.2, energy: 3900 },
      cost: 3.15,
      ingredients: 6,
      compliance: "compliant",
      author: "Dr. Fischer",
    },
  ])

  const availableFilters = [
    { id: "ingredient", label: "Rohstoffe", icon: Database },
    { id: "recipe", label: "Rezepturen", icon: Calculator },
    { id: "active", label: "Aktiv", icon: Target },
    { id: "draft", label: "Entwurf", icon: Edit },
    { id: "dog", label: "Hund", icon: FileText },
    { id: "cat", label: "Katze", icon: FileText },
    { id: "adult", label: "Adult", icon: FileText },
    { id: "puppy", label: "Welpe", icon: FileText },
  ]

  const performSearch = async (term: string) => {
    if (!term.trim()) {
      setSearchResults([])
      return
    }

    setLoading(true)
    try {
      const results: SearchResult[] = []

      // Suche in Rohstoffen
      if (!selectedFilters.length || selectedFilters.includes("ingredient")) {
        const ingredients = await searchIngredients(term)
        ingredients.forEach((ingredient: Ingredient) => {
          const relevance = calculateRelevance(term, ingredient.name, ingredient.supplier)
          results.push({
            id: `ingredient-${ingredient.id}`,
            type: "ingredient",
            name: ingredient.name,
            category: ingredient.category,
            description: `${ingredient.supplier} • ${ingredient.protein.toFixed(1)}% Protein • ${ingredient.price.toFixed(2)} €/kg`,
            metadata: ingredient,
            relevance,
          })
        })
      }

      // Suche in Rezepturen
      if (!selectedFilters.length || selectedFilters.includes("recipe")) {
        recipes
          .filter((recipe) => {
            const matchesSearch =
              recipe.name.toLowerCase().includes(term.toLowerCase()) ||
              recipe.author.toLowerCase().includes(term.toLowerCase())

            const matchesFilters =
              selectedFilters.length === 0 ||
              selectedFilters.some(
                (filter) =>
                  filter === "recipe" ||
                  filter === recipe.status ||
                  filter === recipe.animalType ||
                  filter === recipe.lifeStage,
              )

            return matchesSearch && matchesFilters
          })
          .forEach((recipe) => {
            const relevance = calculateRelevance(term, recipe.name, recipe.author)
            results.push({
              id: `recipe-${recipe.id}`,
              type: "recipe",
              name: recipe.name,
              category: getAnimalTypeLabel(recipe.animalType),
              description: `${recipe.author} • v${recipe.version} • ${recipe.ingredients} Zutaten • ${recipe.cost.toFixed(2)} €/kg`,
              metadata: recipe,
              relevance,
            })
          })
      }

      // Sortiere Ergebnisse
      const sortedResults = sortResults(results, sortBy)
      setSearchResults(sortedResults)
    } catch (error) {
      console.error("Search error:", error)
    } finally {
      setLoading(false)
    }
  }

  const calculateRelevance = (searchTerm: string, name: string, secondary = "") => {
    const term = searchTerm.toLowerCase()
    const nameMatch = name.toLowerCase().includes(term)
    const secondaryMatch = secondary.toLowerCase().includes(term)
    const exactMatch = name.toLowerCase() === term

    if (exactMatch) return 100
    if (nameMatch && name.toLowerCase().startsWith(term)) return 90
    if (nameMatch) return 70
    if (secondaryMatch) return 50
    return 30
  }

  const sortResults = (results: SearchResult[], sortBy: string) => {
    return [...results].sort((a, b) => {
      switch (sortBy) {
        case "relevance":
          return b.relevance - a.relevance
        case "name":
          return a.name.localeCompare(b.name)
        case "type":
          return a.type.localeCompare(b.type)
        case "recent":
          if (a.type === "recipe" && b.type === "recipe") {
            return new Date(b.metadata.lastModified).getTime() - new Date(a.metadata.lastModified).getTime()
          }
          return 0
        default:
          return 0
      }
    })
  }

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

  const toggleFilter = (filterId: string) => {
    setSelectedFilters((prev) => (prev.includes(filterId) ? prev.filter((f) => f !== filterId) : [...prev, filterId]))
  }

  const clearFilters = () => {
    setSelectedFilters([])
  }

  const openItem = (result: SearchResult) => {
    if (result.type === "ingredient") {
      alert(`Öffne Rohstoff: ${result.name} (Demo-Funktion)`)
    } else {
      alert(`Öffne Rezeptur: ${result.name} (Demo-Funktion)`)
    }
  }

  const editItem = (result: SearchResult) => {
    if (result.type === "ingredient") {
      alert(`Bearbeite Rohstoff: ${result.name} (Demo-Funktion)`)
    } else {
      alert(`Bearbeite Rezeptur: ${result.name} (Demo-Funktion)`)
    }
  }

  const duplicateItem = (result: SearchResult) => {
    alert(`Dupliziere ${result.type === "ingredient" ? "Rohstoff" : "Rezeptur"}: ${result.name} (Demo-Funktion)`)
  }

  const exportItem = (result: SearchResult) => {
    alert(`Exportiere ${result.type === "ingredient" ? "Rohstoff" : "Rezeptur"}: ${result.name} (Demo-Funktion)`)
  }

  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      performSearch(searchTerm)
    }, 300)

    return () => clearTimeout(delayedSearch)
  }, [searchTerm, selectedFilters, sortBy])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Globale Suche</h2>
          <p className="text-muted-foreground">Durchsuchen Sie alle Rohstoffe und Rezepturen</p>
        </div>
        <Button variant="outline" onClick={() => setShowAdvanced(!showAdvanced)}>
          <Filter className="h-4 w-4 mr-2" />
          {showAdvanced ? "Einfache Suche" : "Erweiterte Suche"}
        </Button>
      </div>

      {/* Suchbereich */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Suche
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Hauptsuchfeld */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Suchen Sie nach Rohstoffen, Rezepturen, Autoren..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 text-lg h-12"
            />
          </div>

          {/* Erweiterte Suchoptionen */}
          {showAdvanced && (
            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Filter</h4>
                {selectedFilters.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="h-4 w-4 mr-1" />
                    Alle löschen
                  </Button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {availableFilters.map((filter) => {
                  const Icon = filter.icon
                  const isSelected = selectedFilters.includes(filter.id)
                  return (
                    <Button
                      key={filter.id}
                      variant={isSelected ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleFilter(filter.id)}
                      className="flex items-center gap-1"
                    >
                      <Icon className="h-3 w-3" />
                      {filter.label}
                      {isSelected && <X className="h-3 w-3 ml-1" />}
                    </Button>
                  )
                })}
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Sortieren nach:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="flex h-8 rounded-md border border-input bg-background px-2 py-1 text-sm"
                  >
                    <option value="relevance">Relevanz</option>
                    <option value="name">Name</option>
                    <option value="type">Typ</option>
                    <option value="recent">Zuletzt geändert</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Suchergebnisse */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Suchergebnisse</span>
            {searchResults.length > 0 && <Badge variant="secondary">{searchResults.length} Ergebnisse</Badge>}
          </CardTitle>
          {searchTerm && (
            <CardDescription>
              Ergebnisse für "{searchTerm}"{selectedFilters.length > 0 && ` mit ${selectedFilters.length} Filter(n)`}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-muted-foreground">Suche läuft...</div>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="text-center py-8">
              {searchTerm ? (
                <div>
                  <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">Keine Ergebnisse gefunden</h3>
                  <p className="text-muted-foreground">Versuchen Sie andere Suchbegriffe oder entfernen Sie Filter</p>
                </div>
              ) : (
                <div>
                  <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">Beginnen Sie mit der Suche</h3>
                  <p className="text-muted-foreground">
                    Geben Sie einen Suchbegriff ein, um Rohstoffe und Rezepturen zu finden
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {searchResults.map((result) => (
                <div key={result.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {result.type === "ingredient" ? (
                          <Database className="h-4 w-4 text-blue-500" />
                        ) : (
                          <Calculator className="h-4 w-4 text-green-500" />
                        )}
                        <h4 className="font-medium">{result.name}</h4>
                        <Badge variant="outline" className="text-xs">
                          {result.type === "ingredient" ? "Rohstoff" : "Rezeptur"}
                        </Badge>
                        {result.category && (
                          <Badge variant="secondary" className="text-xs">
                            {result.category}
                          </Badge>
                        )}
                      </div>

                      <p className="text-sm text-muted-foreground mb-2">{result.description}</p>

                      {/* Zusätzliche Metadaten */}
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        {result.type === "recipe" && (
                          <>
                            <div className="flex items-center gap-1">
                              <Target className="h-3 w-3" />
                              {getLifeStageLabel(result.metadata.lifeStage)}
                            </div>
                            <div className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              {getStatusLabel(result.metadata.status)}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {new Date(result.metadata.lastModified).toLocaleDateString("de-DE")}
                            </div>
                          </>
                        )}
                        {result.type === "ingredient" && (
                          <>
                            <div className="flex items-center gap-1">
                              <Database className="h-3 w-3" />
                              {result.metadata.type}
                            </div>
                            <div className="flex items-center gap-1">
                              <Euro className="h-3 w-3" />
                              {result.metadata.price.toFixed(2)} €/kg
                            </div>
                          </>
                        )}
                        <div className="flex items-center gap-1">
                          <span>Relevanz: {result.relevance}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Aktionen */}
                    <div className="flex gap-1 ml-4">
                      <Button variant="ghost" size="sm" onClick={() => openItem(result)} title="Anzeigen">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => editItem(result)} title="Bearbeiten">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => duplicateItem(result)} title="Duplizieren">
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => exportItem(result)} title="Exportieren">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Schnellzugriff */}
      {!searchTerm && (
        <Card>
          <CardHeader>
            <CardTitle>Schnellzugriff</CardTitle>
            <CardDescription>Häufig gesuchte Inhalte</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2"
                onClick={() => setSearchTerm("Hühnerfleischmehl")}
              >
                <Database className="h-6 w-6" />
                Hühnerfleischmehl
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2"
                onClick={() => setSearchTerm("Premium Hundefutter")}
              >
                <Calculator className="h-6 w-6" />
                Premium Hundefutter
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2"
                onClick={() => {
                  setSelectedFilters(["active"])
                  setSearchTerm("")
                }}
              >
                <Target className="h-6 w-6" />
                Aktive Rezepturen
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2"
                onClick={() => {
                  setSelectedFilters(["ingredient"])
                  setSearchTerm("")
                }}
              >
                <Database className="h-6 w-6" />
                Alle Rohstoffe
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
