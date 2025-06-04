"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  TrendingUp,
  Target,
  Award,
  AlertTriangle,
  CheckCircle,
  Euro,
  BarChart3,
  PieChart,
  Activity,
  Star,
  ArrowUp,
  ArrowDown,
  Minus,
  Search,
  RefreshCw,
} from "lucide-react"

interface MarketProduct {
  id: string
  name: string
  brand: string
  category: string
  price: number
  activeIngredients: string[]
  dosage: string
  packSize: string
  marketShare: number
  rating: number
  position: "premium" | "mid" | "budget"
  targetArea: string
}

interface CompetitorAnalysis {
  competitor: string
  strengths: string[]
  weaknesses: string[]
  marketPosition: string
  priceRange: string
}

export default function MarktAnalyse() {
  const [selectedCategory, setSelectedCategory] = useState("gelenkgesundheit")
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [competitorUrl, setCompetitorUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  // Simulierte Marktdaten für Ergänzungsfuttermittel
  const marketData: MarketProduct[] = [
    {
      id: "1",
      name: "Gelenk Aktiv Plus",
      brand: "Grau",
      category: "gelenkgesundheit",
      price: 24.9,
      activeIngredients: ["Glucosamin", "Chondroitin", "MSM", "Teufelskralle"],
      dosage: "1-2 Tabletten täglich",
      packSize: "120 Tabletten",
      marketShare: 22.5,
      rating: 4.3,
      position: "mid",
      targetArea: "Gelenke & Bewegungsapparat",
    },
    {
      id: "2",
      name: "Arthro Protect",
      brand: "Canina",
      category: "gelenkgesundheit",
      price: 32.5,
      activeIngredients: ["Glucosamin HCl", "Chondroitinsulfat", "Hyaluronsäure", "Kollagen"],
      dosage: "Nach Körpergewicht",
      packSize: "150g Pulver",
      marketShare: 18.7,
      rating: 4.6,
      position: "premium",
      targetArea: "Gelenke & Knorpel",
    },
    {
      id: "3",
      name: "Joint Care",
      brand: "AniForte",
      category: "gelenkgesundheit",
      price: 19.95,
      activeIngredients: ["Grünlippmuschel", "Glucosamin", "Omega-3"],
      dosage: "5-10g täglich",
      packSize: "250g Pulver",
      marketShare: 15.3,
      rating: 4.1,
      position: "mid",
      targetArea: "Gelenkunterstützung",
    },
    {
      id: "4",
      name: "Gelenk Fit",
      brand: "Bellfor",
      category: "gelenkgesundheit",
      price: 16.9,
      activeIngredients: ["Teufelskralle", "Weidenrinde", "Ingwer"],
      dosage: "1 Tablette pro 10kg",
      packSize: "60 Tabletten",
      marketShare: 12.8,
      rating: 3.9,
      position: "budget",
      targetArea: "Natürliche Gelenkpflege",
    },
    {
      id: "5",
      name: "Premium Joint Formula",
      brand: "Vetoquinol",
      category: "gelenkgesundheit",
      price: 45.8,
      activeIngredients: ["Glucosamin", "Chondroitin", "Boswellia", "Curcumin"],
      dosage: "Tierärztliche Dosierung",
      packSize: "90 Kapseln",
      marketShare: 8.9,
      rating: 4.8,
      position: "premium",
      targetArea: "Therapeutische Gelenkunterstützung",
    },
  ]

  // Darmgesundheit Produkte
  const darmgesundheitData: MarketProduct[] = [
    {
      id: "d1",
      name: "Darm Aktiv Pro",
      brand: "Grau",
      category: "darmgesundheit",
      price: 18.5,
      activeIngredients: ["Probiotika", "Präbiotika", "Flohsamenschalen", "Bentonit"],
      dosage: "1-2 TL täglich",
      packSize: "200g Pulver",
      marketShare: 25.2,
      rating: 4.4,
      position: "mid",
      targetArea: "Darmflora & Verdauung",
    },
    {
      id: "d2",
      name: "Intestinal Care",
      brand: "Canina",
      category: "darmgesundheit",
      price: 28.9,
      activeIngredients: ["Lactobacillus", "Bifidobacterium", "Inulin", "Glutamin"],
      dosage: "Nach Körpergewicht",
      packSize: "100g Pulver",
      marketShare: 19.8,
      rating: 4.7,
      position: "premium",
      targetArea: "Darmregeneration",
    },
  ]

  // Fellgesundheit Produkte
  const fellgesundheitData: MarketProduct[] = [
    {
      id: "f1",
      name: "Fell & Haut Komplex",
      brand: "AniForte",
      category: "fellgesundheit",
      price: 22.95,
      activeIngredients: ["Biotin", "Zink", "Omega-3", "Vitamin E"],
      dosage: "1-2 TL täglich",
      packSize: "250g Pulver",
      marketShare: 21.5,
      rating: 4.2,
      position: "mid",
      targetArea: "Fell & Hautgesundheit",
    },
    {
      id: "f2",
      name: "Skin & Coat Premium",
      brand: "Vetoquinol",
      category: "fellgesundheit",
      price: 35.5,
      activeIngredients: ["Biotin", "Methionin", "Lachsöl", "Vitamin A"],
      dosage: "Tierärztliche Empfehlung",
      packSize: "120 Kapseln",
      marketShare: 16.7,
      rating: 4.6,
      position: "premium",
      targetArea: "Therapeutische Hautpflege",
    },
  ]

  // Eigenes Produkt (Beispiel)
  const ownProduct = {
    name: "Gelenk Pro Formula",
    activeIngredients: ["Glucosamin", "Chondroitin", "MSM", "Kurkuma"],
    dosage: "1-2 Kapseln täglich",
    packSize: "90 Kapseln",
    estimatedPrice: 26.5,
    targetArea: "Gelenkgesundheit & Mobilität",
  }

  const getCurrentMarketData = () => {
    switch (selectedCategory) {
      case "darmgesundheit":
        return darmgesundheitData
      case "fellgesundheit":
        return fellgesundheitData
      default:
        return marketData
    }
  }

  const competitorAnalysis: CompetitorAnalysis[] = [
    {
      competitor: "Grau (Lunderland)",
      strengths: ["Natürliche Inhaltsstoffe", "Gutes Preis-Leistungs-Verhältnis", "Breites Sortiment"],
      weaknesses: ["Begrenzte Premium-Produkte", "Wenig Tierarzt-Marketing"],
      marketPosition: "Mittelklasse-Marktführer",
      priceRange: "€15.00 - €25.00",
    },
    {
      competitor: "Canina",
      strengths: ["Wissenschaftliche Forschung", "Tierarzt-Empfehlungen", "Premium-Image"],
      weaknesses: ["Hohe Preise", "Begrenzte Online-Präsenz"],
      marketPosition: "Premium-Spezialist",
      priceRange: "€25.00 - €35.00",
    },
    {
      competitor: "AniForte",
      strengths: ["Natürliche Produkte", "Online-Marketing", "Gute Bewertungen"],
      weaknesses: ["Junge Marke", "Begrenzte Tierarzt-Akzeptanz"],
      marketPosition: "Online-Challenger",
      priceRange: "€18.00 - €28.00",
    },
    {
      competitor: "Vetoquinol",
      strengths: ["Pharma-Hintergrund", "Tierarzt-Vertrauen", "Wissenschaftliche Studien"],
      weaknesses: ["Sehr hohe Preise", "Begrenzte Verfügbarkeit"],
      marketPosition: "Therapeutischer Marktführer",
      priceRange: "€35.00 - €50.00",
    },
  ]

  const handleUrlAnalysis = async () => {
    if (!competitorUrl) return

    setIsAnalyzing(true)
    // Simuliere URL-Analyse
    setTimeout(() => {
      setIsAnalyzing(false)
      // Hier würde die echte URL-Analyse stattfinden
      alert("URL-Analyse abgeschlossen! Neue Konkurrenzprodukte wurden zur Analyse hinzugefügt.")
    }, 3000)
  }

  const getPositionColor = (position: string) => {
    switch (position) {
      case "premium":
        return "bg-purple-100 text-purple-800"
      case "mid":
        return "bg-blue-100 text-blue-800"
      case "budget":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getComparisonIcon = (ownValue: number, marketValue: number) => {
    if (ownValue > marketValue) return <ArrowUp className="h-4 w-4 text-green-600" />
    if (ownValue < marketValue) return <ArrowDown className="h-4 w-4 text-red-600" />
    return <Minus className="h-4 w-4 text-gray-600" />
  }

  const calculateMarketPosition = () => {
    const currentData = getCurrentMarketData()
    const avgPrice = currentData.reduce((sum, p) => sum + p.price, 0) / currentData.length

    let position = "mid"
    if (ownProduct.estimatedPrice > avgPrice * 1.2) {
      position = "premium"
    } else if (ownProduct.estimatedPrice < avgPrice * 0.8) {
      position = "budget"
    }

    return position
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <TrendingUp className="h-5 w-5" />
            Marktanalyse Ergänzungsfuttermittel
            <Badge variant="default" className="bg-blue-600 ml-auto">
              Spezialisiert
            </Badge>
          </CardTitle>
          <CardDescription className="text-blue-700">
            Benchmarking für Ergänzungsfuttermittel: Gelenkgesundheit, Darmgesundheit, Fellpflege & mehr
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Produktkategorie</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Kategorie auswählen" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gelenkgesundheit">Gelenkgesundheit & Mobilität</SelectItem>
                  <SelectItem value="darmgesundheit">Darmgesundheit & Verdauung</SelectItem>
                  <SelectItem value="fellgesundheit">Fell- & Hautgesundheit</SelectItem>
                  <SelectItem value="immunsystem">Immunsystem & Vitalität</SelectItem>
                  <SelectItem value="beruhigung">Beruhigung & Stress</SelectItem>
                  <SelectItem value="zahnpflege">Zahnpflege & Maulhygiene</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="competitor-url">Konkurrenz-URL analysieren</Label>
              <div className="flex gap-2">
                <Input
                  id="competitor-url"
                  placeholder="https://shop.beispiel.de/gelenkprodukte"
                  value={competitorUrl}
                  onChange={(e) => setCompetitorUrl(e.target.value)}
                />
                <Button onClick={handleUrlAnalysis} disabled={!competitorUrl || isAnalyzing} className="shrink-0">
                  {isAnalyzing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Fügen Sie eine URL mit Konkurrenzprodukten ein für automatische Analyse
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="benchmarking" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="benchmarking">Benchmarking</TabsTrigger>
          <TabsTrigger value="wettbewerb">Wettbewerbsanalyse</TabsTrigger>
          <TabsTrigger value="positionierung">Positionierung</TabsTrigger>
          <TabsTrigger value="empfehlungen">Empfehlungen</TabsTrigger>
        </TabsList>

        <TabsContent value="benchmarking" className="space-y-6">
          {/* Marktübersicht */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Marktanteile
                </CardTitle>
                <CardDescription>
                  {selectedCategory === "gelenkgesundheit" && "Gelenkgesundheit-Segment"}
                  {selectedCategory === "darmgesundheit" && "Darmgesundheit-Segment"}
                  {selectedCategory === "fellgesundheit" && "Fellpflege-Segment"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {getCurrentMarketData().map((product) => (
                  <div key={product.id} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{product.brand}</span>
                      <span>{product.marketShare}%</span>
                    </div>
                    <Progress value={product.marketShare} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Euro className="h-5 w-5" />
                  Preisverteilung
                </CardTitle>
                <CardDescription>Ergänzungsfuttermittel-Preise</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Premium (€30.00+)</span>
                    <span className="font-bold">
                      {getCurrentMarketData().filter((p) => p.price >= 30).length} Produkte
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mittelklasse (€20.00-€30.00)</span>
                    <span className="font-bold">
                      {getCurrentMarketData().filter((p) => p.price >= 20 && p.price < 30).length} Produkte
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Budget (unter €20.00)</span>
                    <span className="font-bold">
                      {getCurrentMarketData().filter((p) => p.price < 20).length} Produkte
                    </span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <div className="flex justify-between text-sm">
                    <span>Durchschnittspreis:</span>
                    <span className="font-bold">
                      €
                      {(
                        getCurrentMarketData().reduce((sum, p) => sum + p.price, 0) / getCurrentMarketData().length
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Ihr Produkt:</span>
                    <span className="font-bold text-blue-600">€{ownProduct.estimatedPrice}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Kundenbewertungen
                </CardTitle>
                <CardDescription>Durchschnittliche Bewertungen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {getCurrentMarketData().map((product) => (
                  <div key={product.id} className="flex justify-between items-center">
                    <span className="text-sm">{product.brand}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{product.rating}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Produktvergleich */}
          <Card>
            <CardHeader>
              <CardTitle>Produktvergleich - {selectedCategory}</CardTitle>
              <CardDescription>Detaillierter Vergleich der Ergänzungsfuttermittel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Produkt</th>
                      <th className="text-center p-2">Wirkstoffe</th>
                      <th className="text-center p-2">Dosierung</th>
                      <th className="text-center p-2">Packungsgröße</th>
                      <th className="text-center p-2">Preis €</th>
                      <th className="text-center p-2">Position</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b bg-blue-50">
                      <td className="p-2 font-bold text-blue-800">Ihr Produkt</td>
                      <td className="text-center p-2 text-sm">{ownProduct.activeIngredients.join(", ")}</td>
                      <td className="text-center p-2 font-bold">{ownProduct.dosage}</td>
                      <td className="text-center p-2 font-bold">{ownProduct.packSize}</td>
                      <td className="text-center p-2 font-bold">{ownProduct.estimatedPrice}</td>
                      <td className="text-center p-2">
                        <Badge className={getPositionColor(calculateMarketPosition())}>
                          {calculateMarketPosition()}
                        </Badge>
                      </td>
                    </tr>
                    {getCurrentMarketData().map((product) => (
                      <tr key={product.id} className="border-b hover:bg-gray-50">
                        <td className="p-2">
                          <div>
                            <div className="font-medium">{product.name}</div>
                            <div className="text-sm text-gray-500">{product.brand}</div>
                          </div>
                        </td>
                        <td className="text-center p-2 text-sm">
                          {product.activeIngredients.slice(0, 3).join(", ")}
                          {product.activeIngredients.length > 3 && "..."}
                        </td>
                        <td className="text-center p-2 text-sm">{product.dosage}</td>
                        <td className="text-center p-2 text-sm">{product.packSize}</td>
                        <td className="text-center p-2">
                          <div className="flex items-center justify-center gap-1">
                            {product.price}
                            {getComparisonIcon(ownProduct.estimatedPrice, product.price)}
                          </div>
                        </td>
                        <td className="text-center p-2">
                          <Badge className={getPositionColor(product.position)}>{product.position}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wettbewerb" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {competitorAnalysis.map((competitor, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    {competitor.competitor}
                  </CardTitle>
                  <CardDescription>{competitor.marketPosition}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-green-700 mb-2 flex items-center gap-1">
                      <CheckCircle className="h-4 w-4" />
                      Stärken
                    </h4>
                    <ul className="space-y-1">
                      {competitor.strengths.map((strength, i) => (
                        <li key={i} className="text-sm text-gray-600">
                          • {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-red-700 mb-2 flex items-center gap-1">
                      <AlertTriangle className="h-4 w-4" />
                      Schwächen
                    </h4>
                    <ul className="space-y-1">
                      {competitor.weaknesses.map((weakness, i) => (
                        <li key={i} className="text-sm text-gray-600">
                          • {weakness}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="flex justify-between text-sm">
                      <span>Preisbereich:</span>
                      <span className="font-medium">{competitor.priceRange}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="positionierung" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Marktposition Ergänzungsfuttermittel
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <Badge className={`${getPositionColor(calculateMarketPosition())} text-lg px-4 py-2`}>
                    {calculateMarketPosition().toUpperCase()}-Segment
                  </Badge>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Zielbereich:</span>
                    <span className="font-medium">{ownProduct.targetArea}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Preis vs. Markt:</span>
                    <span className="font-medium">
                      {ownProduct.estimatedPrice < 25 ? "Wettbewerbsfähig" : "Premium-Bereich"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Wirkstoff-Kombination:</span>
                    <span className="font-medium text-green-600">Ausgewogen</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Markttrends Ergänzungsfuttermittel
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Natürliche Wirkstoffe +15% Nachfrage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Gelenkgesundheit-Segment wächst um 12%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Präventive Gesundheitspflege im Trend</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Tierarzt-Empfehlungen werden wichtiger</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="empfehlungen" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="h-5 w-5" />
                  Strategische Empfehlungen
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Award className="h-4 w-4 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-medium">Wirkstoff-Optimierung</h4>
                      <p className="text-sm text-gray-600">
                        Hyaluronsäure als Premium-Wirkstoff hinzufügen für bessere Differenzierung
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Euro className="h-4 w-4 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-medium">Preispositionierung</h4>
                      <p className="text-sm text-gray-600">
                        Aktuelle Preisstellung ist optimal für das Mittelklasse-Segment
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Target className="h-4 w-4 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-medium">Zielgruppen-Fokus</h4>
                      <p className="text-sm text-gray-600">
                        Hundebesitzer mit älteren Tieren (7+ Jahre) gezielt ansprechen
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-800">
                  <TrendingUp className="h-5 w-5" />
                  Marktchancen nutzen
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Activity className="h-4 w-4 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-medium">Präventive Gesundheit</h4>
                      <p className="text-sm text-gray-600">Trend zur Vorbeugung statt Behandlung nutzen</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Star className="h-4 w-4 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-medium">Tierarzt-Kooperationen</h4>
                      <p className="text-sm text-gray-600">Empfehlungsprogramm für Tierarztpraxen entwickeln</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <BarChart3 className="h-4 w-4 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-medium">Online-Direktvertrieb</h4>
                      <p className="text-sm text-gray-600">Subscription-Modell für regelmäßige Lieferungen</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Aktionsplan Ergänzungsfuttermittel</CardTitle>
              <CardDescription>Konkrete Schritte zur Marktpositionierung</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Wirkstoff-Portfolio erweitern</h4>
                    <p className="text-sm text-gray-600">
                      Hyaluronsäure und Kollagen für Premium-Differenzierung hinzufügen
                    </p>
                  </div>
                  <Badge variant="outline">3 Wochen</Badge>
                </div>
                <div className="flex items-center gap-4 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Tierarzt-Programm starten</h4>
                    <p className="text-sm text-gray-600">Empfehlungsprogramm und Schulungen für Tierarztpraxen</p>
                  </div>
                  <Badge variant="outline">6 Wochen</Badge>
                </div>
                <div className="flex items-center gap-4 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Online-Präsenz ausbauen</h4>
                    <p className="text-sm text-gray-600">Subscription-Service und Direktvertrieb etablieren</p>
                  </div>
                  <Badge variant="outline">8 Wochen</Badge>
                </div>
                <div className="flex items-center gap-4 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    4
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Kontinuierliche Marktbeobachtung</h4>
                    <p className="text-sm text-gray-600">Monatliche Konkurrenzanalyse und Preismonitoring</p>
                  </div>
                  <Badge variant="outline">Laufend</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
