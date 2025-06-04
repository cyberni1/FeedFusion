"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  CheckCircle,
  Database,
  Calculator,
  FileText,
  TrendingUp,
  Clock,
  Activity,
  BarChart3,
  Euro,
  Shield,
} from "lucide-react"
import DbStatusBadge from "./db-status-badge"

interface DashboardComponentProps {
  onQuickAction?: (action: string) => void
}

export default function DashboardComponent({ onQuickAction }: DashboardComponentProps) {
  const [stats, setStats] = useState({
    totalIngredients: 15,
    totalRecipes: 8,
    totalDeclarations: 12,
    activeProjects: 3,
    monthlyGrowth: 12.5,
    costSavings: 8.3,
    complianceScore: 98,
    lastUpdated: new Date().toLocaleString(),
  })

  const [recentActivity] = useState([
    {
      id: 1,
      action: "Neue Rezeptur erstellt",
      item: "Premium Hundefutter Adult",
      time: "vor 2 Stunden",
      type: "recipe",
    },
    { id: 2, action: "Rohstoff hinzugefügt", item: "Bio-Lammfleischmehl", time: "vor 4 Stunden", type: "ingredient" },
    {
      id: 3,
      action: "Deklaration generiert",
      item: "Senior Light Formula",
      time: "vor 6 Stunden",
      type: "declaration",
    },
    { id: 4, action: "Kostenanalyse durchgeführt", item: "Welpen-Starter", time: "vor 1 Tag", type: "calculation" },
    {
      id: 5,
      action: "Compliance-Check bestanden",
      item: "Alle aktiven Rezepturen",
      time: "vor 1 Tag",
      type: "compliance",
    },
  ])

  return (
    <div className="space-y-6">
      {/* System Status */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-800">
            <CheckCircle className="h-5 w-5" />
            System Status
            <div className="flex gap-2 ml-auto">
              <DbStatusBadge />
              <Badge variant="default" className="bg-green-600">
                Alle Systeme aktiv
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm">Datenbank verbunden</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm">API funktional</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm">Backup aktuell</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm">EU-konform</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hauptstatistiken */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rohstoffe</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalIngredients}</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              +3 diese Woche
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rezepturen</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRecipes}</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              +2 diese Woche
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deklarationen</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDeclarations}</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              +5 diese Woche
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
            <Shield className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.complianceScore}%</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <CheckCircle className="h-3 w-3" />
              EU-konform
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Erweiterte Metriken */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Produktivität
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Rezepturen erstellt</span>
                <span>8/10</span>
              </div>
              <Progress value={80} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Deklarationen generiert</span>
                <span>12/15</span>
              </div>
              <Progress value={80} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Kostenanalysen</span>
                <span>6/8</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Euro className="h-5 w-5" />
              Kostenoptimierung
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">€2,340</div>
              <p className="text-sm text-muted-foreground">Einsparungen diesen Monat</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Rohstoffkosten</span>
                <span className="text-green-600">-8.3%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Produktionskosten</span>
                <span className="text-green-600">-5.2%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Gesamteffizienz</span>
                <span className="text-green-600">+12.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Letzte Aktivitäten
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.slice(0, 4).map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.item}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Schnellzugriff */}
      <Card>
        <CardHeader>
          <CardTitle>Schnellzugriff</CardTitle>
          <CardDescription>Häufig verwendete Aktionen</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2 hover:bg-green-50 hover:border-green-300 transition-colors"
              onClick={() => onQuickAction?.("add-ingredient")}
            >
              <Database className="h-6 w-6 text-green-600" />
              <span className="text-xs">Rohstoff hinzufügen</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2 hover:bg-blue-50 hover:border-blue-300 transition-colors"
              onClick={() => onQuickAction?.("new-recipe")}
            >
              <Calculator className="h-6 w-6 text-blue-600" />
              <span className="text-xs">Neue Rezeptur</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2 hover:bg-purple-50 hover:border-purple-300 transition-colors"
              onClick={() => onQuickAction?.("create-declaration")}
            >
              <FileText className="h-6 w-6 text-purple-600" />
              <span className="text-xs">Deklaration erstellen</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2 hover:bg-orange-50 hover:border-orange-300 transition-colors"
              onClick={() => onQuickAction?.("calculate-costs")}
            >
              <Euro className="h-6 w-6 text-orange-600" />
              <span className="text-xs">Kosten berechnen</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2 hover:bg-indigo-50 hover:border-indigo-300 transition-colors"
              onClick={() => onQuickAction?.("start-analysis")}
            >
              <BarChart3 className="h-6 w-6 text-indigo-600" />
              <span className="text-xs">Analyse starten</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2 hover:bg-red-50 hover:border-red-300 transition-colors"
              onClick={() => onQuickAction?.("check-compliance")}
            >
              <Shield className="h-6 w-6 text-red-600" />
              <span className="text-xs">Compliance prüfen</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Systeminfo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Verfügbare Module
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Stammdatenverwaltung</span>
              <Badge variant="default" className="bg-green-600">
                Aktiv
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Rezepturberechnung</span>
              <Badge variant="default" className="bg-green-600">
                Aktiv
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Deklarationsgenerator</span>
              <Badge variant="default" className="bg-green-600">
                Aktiv
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Kostenberechnung</span>
              <Badge variant="default" className="bg-green-600">
                Aktiv
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>AI-Assistent</span>
              <Badge variant="default" className="bg-green-600">
                Aktiv
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Globale Suche</span>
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
              System-Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span>Version</span>
              <span className="font-mono">v2.1.0</span>
            </div>
            <div className="flex justify-between">
              <span>Letzte Aktualisierung</span>
              <span>{stats.lastUpdated}</span>
            </div>
            <div className="flex justify-between">
              <span>Datenbank</span>
              <span>Upstash Redis</span>
            </div>
            <div className="flex justify-between">
              <span>Backup Status</span>
              <Badge variant="default" className="bg-green-600">
                Aktuell
              </Badge>
            </div>
            <div className="flex justify-between">
              <span>EU-Compliance</span>
              <Badge variant="default" className="bg-green-600">
                Zertifiziert
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
