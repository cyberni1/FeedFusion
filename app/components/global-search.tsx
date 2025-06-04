"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Filter,
  Database,
  Calculator,
  FileText,
  Users,
  Clock,
  Eye,
  Edit,
  Copy,
  Download,
  Tag,
} from "lucide-react"

interface SearchResult {
  id: string
  type: "ingredient" | "recipe" | "declaration" | "user"
  title: string
  description: string
  category: string
  lastModified: string
  author: string
  tags: string[]
  relevance: number
}

export default function GlobalSearch() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("relevance")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)

  // Beispieldaten für die Suche
  const allData: SearchResult[] = [
    {
      id: "1",
      type: "ingredient",
      title: "Hühnerfleischmehl",
      description: "Hochwertiges Proteinmehl aus Hühnerfleisch, 65% Protein",
      category: "Proteinquelle",
      lastModified: "2024-01-15",
      author: "B.Ehmer",
      tags: ["protein", "huhn", "fleischmehl"],
      relevance: 95,
    },
    {
      id: "2",
      type: "recipe",
      title: "Premium Hundefutter Adult",
      description: "Ausgewogene Rezeptur für erwachsene Hunde mit hohem Proteingehalt",
      category: "Hundefutter",
      lastModified: "2024-01-14",
      author: "B.Ehmer",
      tags: ["hund", "adult", "premium"],
      relevance: 90,
    },
    {
      id: "3",
      type: "declaration",
      title: "Deklaration Premium Adult",
      description: "EU-konforme Deklaration für Premium Hundefutter Adult",
      category: "Deklaration",
      lastModified: "2024-01-13",
      author: "B.Ehmer",
      tags: ["deklaration", "eu-konform", "adult"],
      relevance: 85,
    },
    {
      id: "4",
      type: "ingredient",
      title: "Bio-Reis",
      description: "Biologisch angebauter Reis als Kohlenhydratquelle",
      category: "Kohlenhydratquelle",
      lastModified: "2024-01-12",
      author: "B.Ehmer",
      tags: ["bio", "reis", "kohlenhydrate"],
      relevance: 80,
    },
    {
      id: "5",
      type: "recipe",
      title: "Senior Light Formula",
      description: "Kalorienreduzierte Rezeptur für ältere Hunde",
      category: "Hundefutter",
      lastModified: "2024-01-11",
      author: "B.Ehmer",
      tags: ["senior", "light", "kalorienarm"],
      relevance: 75,
    },
    {
      id: "6",
      type: "ingredient",
      title: "Vitamin E Premix",
      description: "Vitamin E Zusatzstoff für Futtermittel",
      category: "Zusatzstoff",
      lastModified: "2024-01-10",
      author: "B.Ehmer",
      tags: ["vitamin", "zusatzstoff", "premix"],
      relevance: 70,
    },
  ]

  useEffect(() => {
    if (searchTerm.length > 0) {
      performSearch()
    } else {
      setResults([])
    }
  }, [searchTerm, selectedCategory, sortBy])

  const performSearch = () => {
    setIsSearching(true)

    setTimeout(() => {
      const filteredResults = allData.filter((item) => {
        const matchesSearch =
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

        const matchesCategory = selectedCategory === "all" || item.type === selectedCategory

        return matchesSearch && matchesCategory
      })

      // Sortierung
      if (sortBy === "relevance") {
        filteredResults.sort((a, b) => b.relevance - a.relevance)
      } else if (sortBy === "date") {
        filteredResults.sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime())
      } else if (sortBy === "name") {
        filteredResults.sort((a, b) => a.title.localeCompare(b.title))
      }

      setResults(filteredResults)
      setIsSearching(false)
    }, 300)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "ingredient":
        return <Database className="h-4 w-4" />
      case "recipe":
        return <Calculator className="h-4 w-4" />
      case "declaration":
        return <FileText className="h-4 w-4" />
      case "user":
        return <Users className="h-4 w-4" />
      default:
        return <Search className="h-4 w-4" />
    }
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "ingredient":
        return "bg-blue-100 text-blue-800"
      case "recipe":
        return "bg-green-100 text-green-800"
      case "declaration":
        return "bg-purple-100 text-purple-800"
      case "user":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const quickSearches = [
    "Hühnerfleischmehl",
    "Premium Hundefutter",
    "Vitamin E",
    "Bio-Reis",
    "Senior Formula",
    "Deklaration",
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Globale Suche
          </CardTitle>
          <CardDescription>Durchsuchen Sie alle Rohstoffe, Rezepturen, Deklarationen und mehr</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Suchfeld */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Suchen Sie nach Rohstoffen, Rezepturen, Deklarationen..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Filter und Sortierung */}
          <div className="flex gap-4">
            <div>
              <label className="text-sm font-medium">Kategorie:</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="ml-2 border rounded px-2 py-1 text-sm"
              >
                <option value="all">Alle</option>
                <option value="ingredient">Rohstoffe</option>
                <option value="recipe">Rezepturen</option>
                <option value="declaration">Deklarationen</option>
                <option value="user">Benutzer</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Sortieren:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="ml-2 border rounded px-2 py-1 text-sm"
              >
                <option value="relevance">Relevanz</option>
                <option value="date">Datum</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>

          {/* Schnellsuche */}
          {searchTerm.length === 0 && (
            <div>
              <h3 className="text-sm font-medium mb-2">Häufige Suchen:</h3>
              <div className="flex flex-wrap gap-2">
                {quickSearches.map((term) => (
                  <Button key={term} variant="outline" size="sm" onClick={() => setSearchTerm(term)}>
                    {term}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Suchergebnisse */}
      {searchTerm.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Suchergebnisse</span>
              <Badge variant="outline">{isSearching ? "Suche..." : `${results.length} Ergebnisse`}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isSearching ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                <p className="mt-2 text-muted-foreground">Durchsuche Datenbank...</p>
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-4">
                {results.map((result) => (
                  <div key={result.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getTypeIcon(result.type)}
                          <h3 className="font-medium">{result.title}</h3>
                          <Badge className={getTypeBadgeColor(result.type)}>
                            {result.type === "ingredient"
                              ? "Rohstoff"
                              : result.type === "recipe"
                                ? "Rezeptur"
                                : result.type === "declaration"
                                  ? "Deklaration"
                                  : "Benutzer"}
                          </Badge>
                          <Badge variant="outline">{result.category}</Badge>
                        </div>
                        <p className="text-muted-foreground mb-2">{result.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {result.lastModified}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {result.author}
                          </span>
                          <div className="flex items-center gap-1">
                            <Tag className="h-3 w-3" />
                            {result.tags.map((tag, index) => (
                              <span key={index} className="text-xs bg-gray-100 px-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Keine Ergebnisse gefunden</h3>
                <p className="text-muted-foreground">
                  Versuchen Sie andere Suchbegriffe oder passen Sie die Filter an.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Suchstatistiken */}
      {searchTerm.length > 0 && results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-blue-600">
                {results.filter((r) => r.type === "ingredient").length}
              </div>
              <p className="text-sm text-muted-foreground">Rohstoffe</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-green-600">
                {results.filter((r) => r.type === "recipe").length}
              </div>
              <p className="text-sm text-muted-foreground">Rezepturen</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-purple-600">
                {results.filter((r) => r.type === "declaration").length}
              </div>
              <p className="text-sm text-muted-foreground">Deklarationen</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(results.reduce((acc, r) => acc + r.relevance, 0) / results.length)}%
              </div>
              <p className="text-sm text-muted-foreground">Ø Relevanz</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
