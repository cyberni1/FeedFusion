"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TrendingUp, TrendingDown, Download, Settings, AlertTriangle, CheckCircle } from "lucide-react"

interface CostBreakdown {
  category: string
  amount: number
  percentage: number
  trend: "up" | "down" | "stable"
}

interface ProductionCost {
  rawMaterials: number
  production: number
  packaging: number
  labor: number
  overhead: number
  quality: number
  logistics: number
}

export default function KalkulationModule() {
  const [selectedRecipe, setSelectedRecipe] = useState("premium-dog-adult")
  const [productionVolume, setProductionVolume] = useState(1000)
  const [targetMargin, setTargetMargin] = useState(35)

  const [productionCosts] = useState<ProductionCost>({
    rawMaterials: 2.45,
    production: 0.25,
    packaging: 0.18,
    labor: 0.15,
    overhead: 0.12,
    quality: 0.08,
    logistics: 0.22,
  })

  const totalCost = Object.values(productionCosts).reduce((sum, cost) => sum + cost, 0)
  const suggestedPrice = totalCost * (1 + targetMargin / 100)
  const profitPerUnit = suggestedPrice - totalCost

  const costBreakdown: CostBreakdown[] = [
    { category: "Rohstoffe", amount: productionCosts.rawMaterials, percentage: 70.1, trend: "up" },
    { category: "Produktion", amount: productionCosts.production, percentage: 7.2, trend: "stable" },
    { category: "Verpackung", amount: productionCosts.packaging, percentage: 5.1, trend: "down" },
    { category: "Personal", amount: productionCosts.labor, percentage: 4.3, trend: "up" },
    { category: "Gemeinkosten", amount: productionCosts.overhead, percentage: 3.4, trend: "stable" },
    { category: "Qualitätskontrolle", amount: productionCosts.quality, percentage: 2.3, trend: "stable" },
    { category: "Logistik", amount: productionCosts.logistics, percentage: 6.3, trend: "up" },
  ]

  const [marketAnalysis] = useState([
    { competitor: "Premium Brand A", price: 4.99, quality: "Premium", marketShare: 15 },
    { competitor: "Economy Brand B", price: 2.89, quality: "Standard", marketShare: 25 },
    { competitor: "Organic Brand C", price: 6.49, quality: "Bio", marketShare: 8 },
    { competitor: "Private Label", price: 3.29, quality: "Standard", marketShare: 30 },
  ])

  const calculateROI = () => {
    const investment = productionVolume * totalCost
    const revenue = productionVolume * suggestedPrice
    const profit = revenue - investment
    return (profit / investment) * 100
  }

  const exportCalculation = () => {
    alert("Kalkulation wird exportiert... (Demo-Funktion)")
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Kalkulationsmodul</h2>
          <p className="text-muted-foreground">Umfassende Produktionskosten-Kalkulation und Preisoptimierung</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Einstellungen
          </Button>
          <Button onClick={exportCalculation}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Key Metrics */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Gesamtkosten</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCost.toFixed(3)} €</div>
            <p className="text-xs text-muted-foreground">pro kg</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Empfohlener Preis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{suggestedPrice.toFixed(2)} €</div>
            <p className="text-xs text-muted-foreground">bei {targetMargin}% Marge</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Gewinn pro Einheit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{profitPerUnit.toFixed(3)} €</div>
            <p className="text-xs text-muted-foreground">pro kg</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">ROI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{calculateROI().toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">bei {productionVolume} kg</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="breakdown" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="breakdown">Kostenaufschlüsselung</TabsTrigger>
          <TabsTrigger value="scenarios">Szenarien</TabsTrigger>
          <TabsTrigger value="market">Marktanalyse</TabsTrigger>
          <TabsTrigger value="optimization">Optimierung</TabsTrigger>
        </TabsList>

        <TabsContent value="breakdown" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Kostenstruktur</CardTitle>
                <CardDescription>Detaillierte Aufschlüsselung aller Produktionskosten</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {costBreakdown.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{item.category}</span>
                          {item.trend === "up" && <TrendingUp className="h-4 w-4 text-red-500" />}
                          {item.trend === "down" && <TrendingDown className="h-4 w-4 text-green-500" />}
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold">{item.amount.toFixed(3)} €</div>
                          <div className="text-xs text-muted-foreground">{item.percentage.toFixed(1)}%</div>
                        </div>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Kalkulationsparameter</CardTitle>
                <CardDescription>Anpassung der Berechnungsgrundlagen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="recipe">Rezeptur</Label>
                  <select
                    id="recipe"
                    value={selectedRecipe}
                    onChange={(e) => setSelectedRecipe(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="premium-dog-adult">Premium Hundefutter Adult</option>
                    <option value="senior-dog-light">Senior Hundefutter Light</option>
                    <option value="puppy-formula">Welpenfutter Premium</option>
                    <option value="cat-indoor">Katzenfutter Indoor</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="volume">Produktionsvolumen (kg)</Label>
                  <Input
                    id="volume"
                    type="number"
                    value={productionVolume}
                    onChange={(e) => setProductionVolume(Number.parseInt(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <Label htmlFor="margin">Zielmarge (%)</Label>
                  <Input
                    id="margin"
                    type="number"
                    value={targetMargin}
                    onChange={(e) => setTargetMargin(Number.parseInt(e.target.value) || 0)}
                  />
                </div>

                <div className="pt-4 border-t">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Produktionskosten gesamt:</span>
                      <span className="font-medium">{(productionVolume * totalCost).toLocaleString()} €</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Erwarteter Umsatz:</span>
                      <span className="font-medium">{(productionVolume * suggestedPrice).toLocaleString()} €</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span>Erwarteter Gewinn:</span>
                      <span className="text-green-600">{(productionVolume * profitPerUnit).toLocaleString()} €</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Szenario-Analyse</CardTitle>
              <CardDescription>Vergleich verschiedener Produktions- und Preisszenarien</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Szenario</TableHead>
                      <TableHead>Volumen (kg)</TableHead>
                      <TableHead>Kosten/kg</TableHead>
                      <TableHead>Preis/kg</TableHead>
                      <TableHead>Marge</TableHead>
                      <TableHead>Gewinn gesamt</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Konservativ</TableCell>
                      <TableCell>500</TableCell>
                      <TableCell>{(totalCost * 1.1).toFixed(3)} €</TableCell>
                      <TableCell>{(suggestedPrice * 0.9).toFixed(2)} €</TableCell>
                      <TableCell>22.7%</TableCell>
                      <TableCell className="text-green-600">
                        {(500 * (suggestedPrice * 0.9 - totalCost * 1.1)).toLocaleString()} €
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Realistisch</TableCell>
                      <TableCell>{productionVolume}</TableCell>
                      <TableCell>{totalCost.toFixed(3)} €</TableCell>
                      <TableCell>{suggestedPrice.toFixed(2)} €</TableCell>
                      <TableCell>{targetMargin}%</TableCell>
                      <TableCell className="text-green-600">
                        {(productionVolume * profitPerUnit).toLocaleString()} €
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Optimistisch</TableCell>
                      <TableCell>2000</TableCell>
                      <TableCell>{(totalCost * 0.9).toFixed(3)} €</TableCell>
                      <TableCell>{(suggestedPrice * 1.1).toFixed(2)} €</TableCell>
                      <TableCell>48.9%</TableCell>
                      <TableCell className="text-green-600">
                        {(2000 * (suggestedPrice * 1.1 - totalCost * 0.9)).toLocaleString()} €
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Break-Even Analyse</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold">{Math.ceil(50000 / profitPerUnit).toLocaleString()} kg</div>
                  <p className="text-sm text-muted-foreground">Mindestmenge für 50.000€ Gewinn</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sensitivität</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Rohstoffpreise +10%:</span>
                    <span className="text-red-600">
                      -{(productionCosts.rawMaterials * 0.1 * productionVolume).toFixed(0)}€
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Volumen +50%:</span>
                    <span className="text-green-600">+{(productionVolume * 0.5 * profitPerUnit).toFixed(0)}€</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Risikobewertung</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Badge variant="secondary">Mittleres Risiko</Badge>
                  <p className="text-sm text-muted-foreground">Abhängigkeit von Rohstoffpreisen</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="market" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Marktpositionierung</CardTitle>
              <CardDescription>Vergleich mit Wettbewerbern und Marktanalyse</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Wettbewerber</TableHead>
                      <TableHead>Preis/kg</TableHead>
                      <TableHead>Qualität</TableHead>
                      <TableHead>Marktanteil</TableHead>
                      <TableHead>Position</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {marketAnalysis.map((competitor, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{competitor.competitor}</TableCell>
                        <TableCell>{competitor.price.toFixed(2)} €</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              competitor.quality === "Premium"
                                ? "default"
                                : competitor.quality === "Bio"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {competitor.quality}
                          </Badge>
                        </TableCell>
                        <TableCell>{competitor.marketShare}%</TableCell>
                        <TableCell>
                          {suggestedPrice < competitor.price ? (
                            <Badge variant="default">Günstiger</Badge>
                          ) : suggestedPrice > competitor.price ? (
                            <Badge variant="destructive">Teurer</Badge>
                          ) : (
                            <Badge variant="secondary">Gleich</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-muted/50">
                      <TableCell className="font-bold">Unser Produkt</TableCell>
                      <TableCell className="font-bold">{suggestedPrice.toFixed(2)} €</TableCell>
                      <TableCell>
                        <Badge variant="default">Premium</Badge>
                      </TableCell>
                      <TableCell>-</TableCell>
                      <TableCell>
                        <Badge variant="secondary">Neu</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Preisempfehlung</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-sm">Wettbewerbsfähiger Preis</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm">Premium-Segment positioniert</span>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm">
                    <strong>Empfehlung:</strong> Preis von {suggestedPrice.toFixed(2)}€ liegt im oberen Mittelfeld und
                    ermöglicht gute Margen bei Premium-Positionierung.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Marktchancen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Premium-Segment Wachstum:</span>
                    <span className="text-green-600">+12% p.a.</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Bio-Trend:</span>
                    <span className="text-green-600">+18% p.a.</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Online-Vertrieb:</span>
                    <span className="text-green-600">+25% p.a.</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Kostenoptimierung</CardTitle>
                <CardDescription>Potentielle Einsparungen identifizieren</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Rohstoff-Sourcing optimieren</div>
                      <div className="text-xs text-muted-foreground">Alternative Lieferanten prüfen</div>
                    </div>
                    <Badge variant="default">-8%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Produktionseffizienz steigern</div>
                      <div className="text-xs text-muted-foreground">Automatisierung erweitern</div>
                    </div>
                    <Badge variant="default">-12%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Verpackung optimieren</div>
                      <div className="text-xs text-muted-foreground">Nachhaltige Alternativen</div>
                    </div>
                    <Badge variant="default">-15%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Logistik bündeln</div>
                      <div className="text-xs text-muted-foreground">Transportwege optimieren</div>
                    </div>
                    <Badge variant="default">-20%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Umsatzoptimierung</CardTitle>
                <CardDescription>Strategien zur Gewinnmaximierung</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Premium-Positionierung</div>
                      <div className="text-xs text-muted-foreground">Höhere Margen durch Qualität</div>
                    </div>
                    <Badge variant="secondary">+15%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Produktvarianten</div>
                      <div className="text-xs text-muted-foreground">Verschiedene Größen anbieten</div>
                    </div>
                    <Badge variant="secondary">+8%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Direktvertrieb</div>
                      <div className="text-xs text-muted-foreground">Handelsmarge einsparen</div>
                    </div>
                    <Badge variant="secondary">+25%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Abo-Modell</div>
                      <div className="text-xs text-muted-foreground">Planbare Umsätze</div>
                    </div>
                    <Badge variant="secondary">+12%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Optimierungsempfehlungen</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">Kurzfristig (1-3 Monate)</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Lieferantenverhandlungen</li>
                    <li>• Verpackungsoptimierung</li>
                    <li>• Produktionsplanung</li>
                  </ul>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2">Mittelfristig (3-12 Monate)</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Automatisierung</li>
                    <li>• Produktvarianten</li>
                    <li>• Direktvertrieb aufbauen</li>
                  </ul>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-medium text-purple-800 mb-2">Langfristig (1-2 Jahre)</h4>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• Marktexpansion</li>
                    <li>• Neue Produktlinien</li>
                    <li>• Vertikale Integration</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
