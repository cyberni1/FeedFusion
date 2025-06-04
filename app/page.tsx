"use client"

import React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  Calculator,
  Upload,
  Shield,
  Clock,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  Database,
  Printer,
  Link,
  Euro,
  Github,
  Search,
  Bot,
  RefreshCw,
  XCircle,
} from "lucide-react"
import DatabaseStammdatenManager from "./components/database-stammdaten-manager"
import RezepturCalculator from "./components/rezeptur-calculator"
import DeklarationGenerator from "./components/deklaration-generator"
import KalkulationModule from "./components/kalkulation-module"
import GitIntegration from "./components/git-integration"
import GlobalSearch from "./components/global-search"
import AIAssistant from "./components/ai-assistant"
import DashboardStats from "./components/dashboard-stats"
import { getIngredients, getRecipes, getIngredientsCount, getDatabaseStatus } from "../lib/database"

export default function FuttermittelTool() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [stats, setStats] = useState({
    totalRecipes: 0,
    activeIngredients: 0,
    completedDeclarations: 0,
    pendingAnalysis: 0,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [error, setError] = useState<string>("")
  const [dbStatus, setDbStatus] = useState(getDatabaseStatus())

  // Lade Statistiken
  const loadStats = async () => {
    setIsLoading(true)
    setError("")

    const status = getDatabaseStatus()
    setDbStatus(status)

    try {
      const [ingredients, recipes, ingredientCount] = await Promise.all([
        getIngredients(),
        getRecipes(),
        getIngredientsCount(),
      ])

      setStats({
        totalRecipes: recipes.length,
        activeIngredients: ingredientCount,
        completedDeclarations: 0,
        pendingAnalysis: 0,
      })

      if (status.isPreview) {
        setError("Vorschaumodus: DATABASE_URL nicht korrekt konfiguriert")
      }

      setLastUpdated(new Date())
    } catch (error) {
      console.error("Fehler beim Laden der Statistiken:", error)
      setError(error instanceof Error ? error.message : "Unbekannter Fehler")
      setStats({
        totalRecipes: 0,
        activeIngredients: 0,
        completedDeclarations: 0,
        pendingAnalysis: 0,
      })
    } finally {
      setIsLoading(false)
    }
  }

  React.useEffect(() => {
    loadStats()
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f0ebe5" }}>
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-8 mb-4">
            <img
              src="/images/feedfusion-logo.png"
              alt="FeedFusion Logo"
              className="w-auto"
              style={{ height: "108px" }}
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Futtermittel-Rezeptur & Deklarations-Tool</h1>
              <p className="text-lg text-gray-600">
                Automatisierte Rezepturberechnung und rechtskonforme Deklaration gemäß EU-Verordnung (EG) Nr. 767/2009
              </p>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="search" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Suche
            </TabsTrigger>
            <TabsTrigger value="ai-assistant" className="flex items-center gap-2">
              <Bot className="h-4 w-4" />
              AI-Assistent
            </TabsTrigger>
            <TabsTrigger value="stammdaten" className="flex items-center gap-2">
              <Database className="h-4 w-4" />
              Stammdaten
            </TabsTrigger>
            <TabsTrigger value="rezeptur" className="flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              Rezeptur
            </TabsTrigger>
            <TabsTrigger value="deklaration" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Deklaration
            </TabsTrigger>
            <TabsTrigger value="kalkulation" className="flex items-center gap-2">
              <Euro className="h-4 w-4" />
              Kalkulation
            </TabsTrigger>
            <TabsTrigger value="git" className="flex items-center gap-2">
              <Github className="h-4 w-4" />
              Git
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Database Status Card */}
            <Card
              className={
                dbStatus.isPreview
                  ? "border-orange-200 bg-orange-50"
                  : dbStatus.available
                    ? "border-green-200 bg-green-50"
                    : "border-red-200 bg-red-50"
              }
            >
              <CardHeader>
                <CardTitle
                  className={`flex items-center gap-2 ${
                    dbStatus.isPreview ? "text-orange-800" : dbStatus.available ? "text-green-800" : "text-red-800"
                  }`}
                >
                  {dbStatus.isPreview ? (
                    <AlertTriangle className="h-5 w-5" />
                  ) : dbStatus.available ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <XCircle className="h-5 w-5" />
                  )}
                  Datenbank-Status
                  <Button variant="ghost" size="sm" onClick={loadStats} disabled={isLoading} className="ml-auto">
                    <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
                    Aktualisieren
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      {dbStatus.isPreview ? (
                        <>
                          <p className="text-orange-700 font-medium">⚠️ Vorschaumodus aktiv</p>
                          <p className="text-sm text-orange-600">DATABASE_URL ist nicht korrekt konfiguriert</p>
                        </>
                      ) : dbStatus.available ? (
                        <>
                          <p className="text-green-700 font-medium">✅ Neon PostgreSQL Datenbank verbunden</p>
                          <p className="text-sm text-green-600">Alle Daten werden persistent gespeichert</p>
                        </>
                      ) : (
                        <>
                          <p className="text-red-700 font-medium">❌ Datenbank nicht verfügbar</p>
                          <p className="text-sm text-red-600">{dbStatus.message}</p>
                        </>
                      )}
                    </div>
                    <Badge
                      variant="default"
                      className={
                        dbStatus.isPreview ? "bg-orange-600" : dbStatus.available ? "bg-green-600" : "bg-red-600"
                      }
                    >
                      {dbStatus.isPreview ? "Vorschau" : dbStatus.available ? "Live" : "Offline"}
                    </Badge>
                  </div>

                  {error && (
                    <div
                      className={`mt-2 p-2 border rounded text-sm ${
                        dbStatus.isPreview ? "bg-orange-50 border-orange-200" : "bg-red-50 border-red-200"
                      }`}
                    >
                      <strong>Status:</strong> {error}
                    </div>
                  )}

                  {lastUpdated && (
                    <p className="text-xs text-gray-500">
                      Letzte Aktualisierung: {lastUpdated.toLocaleTimeString("de-DE")}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Aktive Rezepturen</CardTitle>
                  <Calculator className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{isLoading ? "..." : stats.totalRecipes}</div>
                  <p className="text-xs text-muted-foreground">
                    {dbStatus.isPreview ? "Beispieldaten" : dbStatus.available ? "Aus Datenbank" : "Nicht verfügbar"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rohstoffe erfasst</CardTitle>
                  <Database className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{isLoading ? "..." : stats.activeIngredients}</div>
                  <p className="text-xs text-muted-foreground">
                    {dbStatus.isPreview
                      ? "Beispieldaten"
                      : dbStatus.available
                        ? "In Neon-Datenbank"
                        : "Nicht verfügbar"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Deklarationen</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{isLoading ? "..." : stats.completedDeclarations}</div>
                  <p className="text-xs text-muted-foreground">
                    {dbStatus.isPreview ? "Beispieldaten" : "Rechtssicher erstellt"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Analysen</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{isLoading ? "..." : stats.pendingAnalysis}</div>
                  <p className="text-xs text-muted-foreground">
                    {dbStatus.isPreview ? "Beispieldaten" : "Warten auf Verarbeitung"}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Erweiterte Dashboard-Statistiken */}
            <DashboardStats />

            {/* Features Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    Aktuelle Funktionen
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="h-4 w-4" />
                      <span>Neon PostgreSQL Integration</span>
                    </div>
                    <Badge
                      variant="default"
                      className={
                        dbStatus.isPreview ? "bg-orange-600" : dbStatus.available ? "bg-green-600" : "bg-red-600"
                      }
                    >
                      {dbStatus.isPreview ? "Vorschau" : dbStatus.available ? "Aktiv" : "Offline"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calculator className="h-4 w-4" />
                      <span>Rezepturberechnung</span>
                    </div>
                    <Badge variant="default" className="bg-green-600">
                      Aktiv
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      <span>Automatische Deklaration</span>
                    </div>
                    <Badge variant="default" className="bg-green-600">
                      Aktiv
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      <span>Git-Integration</span>
                    </div>
                    <Badge variant="default" className="bg-green-600">
                      Aktiv
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-500" />
                    Zukünftige Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      <span>Positivlistenprüfung (DLG)</span>
                    </div>
                    <Badge variant="secondary">Geplant</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Printer className="h-4 w-4" />
                      <span>Etikettenvorlagen Export</span>
                    </div>
                    <Badge variant="secondary">Geplant</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Link className="h-4 w-4" />
                      <span>ERP-System Anbindung</span>
                    </div>
                    <Badge variant="secondary">Geplant</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Schnellzugriff</CardTitle>
                <CardDescription>
                  {dbStatus.isPreview
                    ? "Im Vorschaumodus sind nur Ansichtsfunktionen verfügbar"
                    : "Häufig verwendete Aktionen"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setActiveTab("stammdaten")}
                  >
                    <Upload className="h-6 w-6" />
                    Rohstoffe anzeigen
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => setActiveTab("search")}>
                    <Search className="h-6 w-6" />
                    Suche
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setActiveTab("ai-assistant")}
                  >
                    <Bot className="h-6 w-6" />
                    AI-Assistent
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => setActiveTab("git")}>
                    <Github className="h-6 w-6" />
                    Git-Verwaltung
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                    disabled={dbStatus.isPreview}
                    onClick={() => setActiveTab("rezeptur")}
                  >
                    <Calculator className="h-6 w-6" />
                    Neue Rezeptur
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                    disabled={dbStatus.isPreview}
                    onClick={() => setActiveTab("deklaration")}
                  >
                    <FileText className="h-6 w-6" />
                    Deklaration
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="search">
            <GlobalSearch />
          </TabsContent>

          <TabsContent value="ai-assistant">
            <AIAssistant />
          </TabsContent>

          <TabsContent value="stammdaten">
            <DatabaseStammdatenManager />
          </TabsContent>

          <TabsContent value="rezeptur">
            <RezepturCalculator />
          </TabsContent>

          <TabsContent value="deklaration">
            <DeklarationGenerator />
          </TabsContent>

          <TabsContent value="kalkulation">
            <KalkulationModule />
          </TabsContent>

          <TabsContent value="git">
            <GitIntegration />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
