"use client"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { FileText, Calculator, BarChart3, Database, Euro, Github, Search, Bot, TrendingUp } from "lucide-react"

// Import aller Komponenten
import DashboardComponent from "./components/dashboard-component"
import StammdatenManager from "./components/stammdaten-manager"
import RezepturCalculator from "./components/rezeptur-calculator"
import DeklarationGenerator from "./components/deklaration-generator"
import KalkulationModule from "./components/kalkulation-module"
import GlobalSearch from "./components/global-search"
import AiAssistant from "./components/ai-assistant"
import GitIntegration from "./components/git-integration"
import MarktAnalyse from "./components/markt-analyse"

export default function FuttermittelTool() {
  const [activeTab, setActiveTab] = useState("dashboard")

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "add-ingredient":
        setActiveTab("stammdaten")
        break
      case "new-recipe":
        setActiveTab("rezeptur")
        break
      case "create-declaration":
        setActiveTab("deklaration")
        break
      case "calculate-costs":
        setActiveTab("kalkulation")
        break
      case "start-analysis":
        setActiveTab("analyse")
        break
      case "check-compliance":
        setActiveTab("dashboard")
        break
      default:
        break
    }
  }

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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">FeedFusion - Futtermittel-Management-System</h1>
              <p className="text-lg text-gray-600">
                Vollständige Lösung für Rezepturberechnung, Deklaration und Kostenkalkulation gemäß EU-Verordnung (EG)
                Nr. 767/2009
              </p>
              <div className="flex gap-2 mt-2">
                <Badge variant="default" className="bg-green-600">
                  Alle Module aktiv
                </Badge>
                <Badge variant="outline">EU-konform</Badge>
                <Badge variant="outline">Live-Datenbank</Badge>
                <Badge variant="outline">Marktanalyse</Badge>
              </div>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-9">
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
            <TabsTrigger value="analyse" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Marktanalyse
            </TabsTrigger>
            <TabsTrigger value="git" className="flex items-center gap-2">
              <Github className="h-4 w-4" />
              Git
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <DashboardComponent onQuickAction={handleQuickAction} />
          </TabsContent>

          <TabsContent value="search">
            <GlobalSearch />
          </TabsContent>

          <TabsContent value="ai-assistant">
            <AiAssistant />
          </TabsContent>

          <TabsContent value="stammdaten">
            <StammdatenManager />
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

          <TabsContent value="analyse">
            <MarktAnalyse />
          </TabsContent>

          <TabsContent value="git">
            <GitIntegration />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
