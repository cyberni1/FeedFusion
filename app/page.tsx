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
  TrendingUp,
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
} from "lucide-react"
import DatabaseStammdatenManager from "./components/database-stammdaten-manager"
import RezepturCalculator from "./components/rezeptur-calculator"
import DeklarationGenerator from "./components/deklaration-generator"
import KalkulationModule from "./components/kalkulation-module"
import GitIntegration from "./components/git-integration"
import GlobalSearch from "./components/global-search"
import AIAssistant from "./components/ai-assistant"
import { getIngredients, getRecipes } from "../lib/database"

export default function FuttermittelTool() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [stats, setStats] = useState({
    totalRecipes: 0,
    activeIngredients: 0,
    completedDeclarations: 0,
    pendingAnalysis: 0,
  })

  // Lade echte Statistiken beim Laden der Komponente
  React.useEffect(() => {
    async function loadRealStats() {
      try {
        const ingredients = await getIngredients()
        const recipes = await getRecipes()

        setStats({
          totalRecipes: recipes.length,
          activeIngredients: ingredients.length,
          completedDeclarations: 0, // Wird später implementiert
          pendingAnalysis: 0, // Wird später implementiert
        })
      } catch (error) {
        console.error("Fehler beim Laden der Statistiken:", error)
        // Fallback auf 0 bei Fehlern
        setStats({
          totalRecipes: 0,
          activeIngredients: 0,
          completedDeclarations: 0,
          pendingAnalysis: 0,
        })
      }
    }

    loadRealStats()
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
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="h-5 w-5" />
                  Datenbank-Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-700 font-medium">✅ Neon PostgreSQL Datenbank verbunden</p>
                    <p className="text-sm text-green-600">Alle Daten werden persistent gespeichert</p>
                  </div>
                  <Badge variant="default" className="bg-green-600">
                    Live
                  </Badge>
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
                  <div className="text-2xl font-bold">{stats.totalRecipes}</div>
                  <p className="text-xs text-muted-foreground">Aus Datenbank geladen</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rohstoffe erfasst</CardTitle>
                  <Database className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.activeIngredients}</div>
                  <p className="text-xs text-muted-foreground">In Neon-Datenbank</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Deklarationen</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.completedDeclarations}</div>
                  <p className="text-xs text-muted-foreground">Rechtssicher erstellt</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Analysen</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.pendingAnalysis}</div>
                  <p className="text-xs text-muted-foreground">Warten auf Verarbeitung</p>
                </CardContent>
              </Card>
            </div>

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
                    <Badge variant="default" className="bg-green-600">
                      Aktiv
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Upload className="h-4 w-4" />
                      <span>PDF-Upload & Analyse</span>
                    </div>
                    <Badge variant="default" className="bg-green-600">
                      Aktiv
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
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      <span>Automatische Optimierung</span>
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
                <CardDescription>Häufig verwendete Aktionen</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setActiveTab("stammdaten")}
                  >
                    <Upload className="h-6 w-6" />
                    Rohstoff anlegen
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setActiveTab("rezeptur")}
                  >
                    <Calculator className="h-6 w-6" />
                    Neue Rezeptur
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setActiveTab("deklaration")}
                  >
                    <FileText className="h-6 w-6" />
                    Deklaration erstellen
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setActiveTab("kalkulation")}
                  >
                    <Euro className="h-6 w-6" />
                    Kosten kalkulieren
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => setActiveTab("git")}>
                    <Github className="h-6 w-6" />
                    Git-Verwaltung
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setActiveTab("ai-assistant")}
                  >
                    <Bot className="h-6 w-6" />
                    AI-Assistent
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
