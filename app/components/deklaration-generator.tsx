"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { FileText, Printer, CheckCircle, AlertTriangle, Shield, Globe, Building } from "lucide-react"

interface Declaration {
  productName: string
  manufacturer: string
  address: string
  animalSpecies: string
  lifeStage: string
  ingredients: string[]
  analyticalConstituents: {
    protein: number
    fat: number
    fiber: number
    ash: number
    moisture: number
    energy: number
  }
  additives: {
    category: string
    name: string
    amount: string
    eNumber?: string
  }[]
  feedingInstructions: string
  storageInstructions: string
  batchNumber: string
  productionDate: string
  expiryDate: string
  netWeight: string
  author: string
}

export default function DeklarationGenerator() {
  const [selectedRecipe, setSelectedRecipe] = useState("premium-dog-adult")
  const [declaration] = useState<Declaration>({
    productName: "Premium Hundefutter Adult",
    manufacturer: "PetFood Excellence GmbH",
    address: "Musterstraße 123, 12345 Musterstadt, Deutschland",
    animalSpecies: "Hunde",
    lifeStage: "Ausgewachsene Hunde",
    ingredients: [
      "Hühnerfleischmehl (35%)",
      "Reis (25%)",
      "Süßkartoffel (20%)",
      "Lachsöl (5%)",
      "Rübenschnitzel (3%)",
      "Leinsamen (2%)",
      "Vitamine und Mineralstoffe",
    ],
    analyticalConstituents: {
      protein: 26.8,
      fat: 14.2,
      fiber: 3.1,
      ash: 7.8,
      moisture: 10.0,
      energy: 3850,
    },
    additives: [
      {
        category: "Ernährungsphysiologische Zusatzstoffe",
        name: "Vitamin A",
        amount: "15.000 IE/kg",
        eNumber: "E672",
      },
      {
        category: "Ernährungsphysiologische Zusatzstoffe",
        name: "Vitamin D3",
        amount: "1.500 IE/kg",
        eNumber: "E671",
      },
      {
        category: "Ernährungsphysiologische Zusatzstoffe",
        name: "Vitamin E",
        amount: "150 mg/kg",
      },
      {
        category: "Technologische Zusatzstoffe",
        name: "Tocopherolextrakte natürlichen Ursprungs",
        amount: "100 mg/kg",
        eNumber: "E306",
      },
    ],
    feedingInstructions:
      "Täglich 2-4% des Körpergewichts je nach Aktivität und Alter. Immer frisches Wasser bereitstellen.",
    storageInstructions: "Kühl und trocken lagern. Nach dem Öffnen innerhalb von 6 Wochen verbrauchen.",
    batchNumber: "PD240115001",
    productionDate: "15.01.2024",
    expiryDate: "15.01.2026",
    netWeight: "12 kg",
    author: "B.Ehmer",
  })

  const [complianceChecks] = useState([
    { rule: "EU-Verordnung 767/2009", status: "compliant", description: "Kennzeichnung von Futtermitteln" },
    { rule: "Zusatzstoff-Verordnung", status: "compliant", description: "Zulässige Zusatzstoffe und Höchstmengen" },
    { rule: "Rückverfolgbarkeit", status: "compliant", description: "Vollständige Dokumentation der Lieferkette" },
    { rule: "Allergenkennzeichnung", status: "warning", description: "Prüfung auf potentielle Allergene erforderlich" },
    { rule: "HACCP-Konformität", status: "compliant", description: "Hygiene- und Sicherheitsstandards" },
  ])

  const generateLabel = () => {
    alert("Etikettenvorlage wird generiert... (Demo-Funktion)")
  }

  const exportDeclaration = (format: string) => {
    alert(`Export als ${format} wird vorbereitet... (Demo-Funktion)`)
  }

  const validateDeclaration = () => {
    alert("Deklaration wird validiert... (Demo-Funktion)")
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Deklarationsgenerator</h2>
          <p className="text-muted-foreground">Automatische Erstellung rechtskonformer Futtermitteldeklarationen</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={validateDeclaration}>
            <Shield className="h-4 w-4 mr-2" />
            Validieren
          </Button>
          <Button onClick={generateLabel}>
            <Printer className="h-4 w-4 mr-2" />
            Etikett erstellen
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Declaration Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rezeptur auswählen</CardTitle>
              <CardDescription>Wählen Sie eine Rezeptur für die Deklarationserstellung</CardDescription>
            </CardHeader>
            <CardContent>
              <select
                value={selectedRecipe}
                onChange={(e) => setSelectedRecipe(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="premium-dog-adult">Premium Hundefutter Adult</option>
                <option value="senior-dog-light">Senior Hundefutter Light</option>
                <option value="puppy-formula">Welpenfutter Premium</option>
                <option value="cat-indoor">Katzenfutter Indoor</option>
              </select>
            </CardContent>
          </Card>

          <Tabs defaultValue="preview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="preview">Vorschau</TabsTrigger>
              <TabsTrigger value="ingredients">Zutaten</TabsTrigger>
              <TabsTrigger value="additives">Zusatzstoffe</TabsTrigger>
              <TabsTrigger value="instructions">Anweisungen</TabsTrigger>
            </TabsList>

            <TabsContent value="preview">
              <Card>
                <CardHeader>
                  <CardTitle>Deklarationsvorschau</CardTitle>
                  <CardDescription>Vollständige Produktdeklaration gemäß EU-Verordnung</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Product Information */}
                  <div className="space-y-4">
                    <div className="text-center border-b pb-4">
                      <h3 className="text-2xl font-bold">{declaration.productName}</h3>
                      <p className="text-lg">Alleinfuttermittel für {declaration.animalSpecies}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <strong>Hersteller:</strong>
                        <br />
                        {declaration.manufacturer}
                        <br />
                        {declaration.address}
                      </div>
                      <div>
                        <strong>Produktinformationen:</strong>
                        <br />
                        Nettogewicht: {declaration.netWeight}
                        <br />
                        Chargennummer: {declaration.batchNumber}
                        <br />
                        Mindesthaltbarkeit: {declaration.expiryDate}
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Ingredients */}
                  <div>
                    <h4 className="font-bold mb-2">Zusammensetzung:</h4>
                    <p className="text-sm">{declaration.ingredients.join(", ")}</p>
                  </div>

                  <Separator />

                  {/* Analytical Constituents */}
                  <div>
                    <h4 className="font-bold mb-2">Analytische Bestandteile:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>Rohprotein: {declaration.analyticalConstituents.protein}%</div>
                      <div>Rohfett: {declaration.analyticalConstituents.fat}%</div>
                      <div>Rohfaser: {declaration.analyticalConstituents.fiber}%</div>
                      <div>Rohasche: {declaration.analyticalConstituents.ash}%</div>
                      <div>Feuchtigkeit: {declaration.analyticalConstituents.moisture}%</div>
                      <div>Umsetzbare Energie: {declaration.analyticalConstituents.energy} kcal/kg</div>
                    </div>
                  </div>

                  <Separator />

                  {/* Additives */}
                  <div>
                    <h4 className="font-bold mb-2">Zusatzstoffe:</h4>
                    <div className="space-y-2 text-sm">
                      {Object.entries(
                        declaration.additives.reduce(
                          (acc, additive) => {
                            if (!acc[additive.category]) acc[additive.category] = []
                            acc[additive.category].push(additive)
                            return acc
                          },
                          {} as Record<string, typeof declaration.additives>,
                        ),
                      ).map(([category, additives]) => (
                        <div key={category}>
                          <strong>{category}:</strong>
                          <br />
                          {additives.map((additive, index) => (
                            <span key={index}>
                              {additive.name} {additive.eNumber ? `(${additive.eNumber})` : ""}: {additive.amount}
                              {index < additives.length - 1 ? ", " : ""}
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Instructions */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold mb-2">Fütterungsempfehlung:</h4>
                      <p className="text-sm">{declaration.feedingInstructions}</p>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Lagerungshinweise:</h4>
                      <p className="text-sm">{declaration.storageInstructions}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ingredients">
              <Card>
                <CardHeader>
                  <CardTitle>Zutatenliste</CardTitle>
                  <CardDescription>Reihenfolge nach absteigendem Gewichtsanteil</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {declaration.ingredients.map((ingredient, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline">{index + 1}</Badge>
                          <span>{ingredient}</span>
                        </div>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="additives">
              <Card>
                <CardHeader>
                  <CardTitle>Zusatzstoffe</CardTitle>
                  <CardDescription>Ernährungsphysiologische und technologische Zusatzstoffe</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(
                      declaration.additives.reduce(
                        (acc, additive) => {
                          if (!acc[additive.category]) acc[additive.category] = []
                          acc[additive.category].push(additive)
                          return acc
                        },
                        {} as Record<string, typeof declaration.additives>,
                      ),
                    ).map(([category, additives]) => (
                      <div key={category} className="space-y-2">
                        <h4 className="font-medium text-lg">{category}</h4>
                        {additives.map((additive, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <div className="font-medium">{additive.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {additive.eNumber && `E-Nummer: ${additive.eNumber} • `}
                                Menge: {additive.amount}
                              </div>
                            </div>
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="instructions">
              <Card>
                <CardHeader>
                  <CardTitle>Fütterungs- und Lagerungshinweise</CardTitle>
                  <CardDescription>Wichtige Anweisungen für Verbraucher</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="feeding">Fütterungsempfehlung</Label>
                    <Textarea id="feeding" value={declaration.feedingInstructions} readOnly className="mt-2" rows={3} />
                  </div>
                  <div>
                    <Label htmlFor="storage">Lagerungshinweise</Label>
                    <Textarea id="storage" value={declaration.storageInstructions} readOnly className="mt-2" rows={2} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label>Produktionsdatum</Label>
                      <Input value={declaration.productionDate} readOnly />
                    </div>
                    <div>
                      <Label>Mindesthaltbarkeit</Label>
                      <Input value={declaration.expiryDate} readOnly />
                    </div>
                    <div>
                      <Label>Chargennummer</Label>
                      <Input value={declaration.batchNumber} readOnly />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Compliance and Export */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Rechtliche Prüfung
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {complianceChecks.map((check, index) => (
                <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="mt-0.5">
                    {check.status === "compliant" ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{check.rule}</div>
                    <div className="text-xs text-muted-foreground">{check.description}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Export-Optionen</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" onClick={() => exportDeclaration("PDF")}>
                <FileText className="h-4 w-4 mr-2" />
                PDF-Deklaration
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => exportDeclaration("Word")}>
                <FileText className="h-4 w-4 mr-2" />
                Word-Dokument
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={generateLabel}>
                <Printer className="h-4 w-4 mr-2" />
                Etikettenvorlage
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => exportDeclaration("XML")}>
                <Globe className="h-4 w-4 mr-2" />
                XML für ERP
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Zukünftige Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-blue-500" />
                <span>DLG-Positivlistenprüfung</span>
                <Badge variant="secondary">Geplant</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Building className="h-4 w-4 text-blue-500" />
                <span>Labor-Anbindung</span>
                <Badge variant="secondary">Geplant</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Globe className="h-4 w-4 text-blue-500" />
                <span>Multi-Language Support</span>
                <Badge variant="secondary">Geplant</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
