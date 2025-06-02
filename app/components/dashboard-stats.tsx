"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Package, FileText, Clock, Beaker } from "lucide-react"
import { getDashboardStats, getRecentActivity } from "../actions/dashboard-actions"

interface DashboardStats {
  activeRecipes: number
  totalIngredients: number
  totalDeclarations: number
  pendingAnalyses: number
  recipeGrowth: number
}

interface RecentActivity {
  recentRecipes: Array<{
    name: string
    created_at: string
    status: string
  }>
  recentIngredients: Array<{
    name: string
    created_at: string
    category: string
  }>
}

export default function DashboardStats() {
  const [stats, setStats] = useState<DashboardStats>({
    activeRecipes: 0,
    totalIngredients: 0,
    totalDeclarations: 0,
    pendingAnalyses: 0,
    recipeGrowth: 0,
  })
  const [activity, setActivity] = useState<RecentActivity>({
    recentRecipes: [],
    recentIngredients: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [statsData, activityData] = await Promise.all([getDashboardStats(), getRecentActivity()])
        setStats(statsData)
        setActivity(activityData)
      } catch (error) {
        console.error("Fehler beim Laden der Dashboard-Daten:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Laden...</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">-</div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Statistik-Karten */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Aktive Rezepturen</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeRecipes}</div>
            {stats.recipeGrowth !== 0 && (
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {stats.recipeGrowth > 0 ? (
                  <>
                    <TrendingUp className="h-3 w-3 text-green-500" />+{stats.recipeGrowth} seit letzter Woche
                  </>
                ) : (
                  <>
                    <TrendingDown className="h-3 w-3 text-red-500" />
                    {stats.recipeGrowth} seit letzter Woche
                  </>
                )}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rohstoffe erfasst</CardTitle>
            <Beaker className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalIngredients}</div>
            <p className="text-xs text-muted-foreground">In Neon-Datenbank</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deklarationen</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDeclarations}</div>
            <p className="text-xs text-muted-foreground">Rechtssicher erstellt</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Analysen</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingAnalyses}</div>
            <p className="text-xs text-muted-foreground">Warten auf Verarbeitung</p>
          </CardContent>
        </Card>
      </div>

      {/* Letzte Aktivitäten */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Letzte Rezepturen</CardTitle>
            <CardDescription>Zuletzt erstellte oder bearbeitete Rezepturen</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activity.recentRecipes.length > 0 ? (
                activity.recentRecipes.map((recipe, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{recipe.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(recipe.created_at).toLocaleDateString("de-DE")}
                      </p>
                    </div>
                    <Badge variant={recipe.status === "active" ? "default" : "secondary"}>{recipe.status}</Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Keine Rezepturen vorhanden</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Letzte Rohstoffe</CardTitle>
            <CardDescription>Zuletzt hinzugefügte Rohstoffe</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activity.recentIngredients.length > 0 ? (
                activity.recentIngredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{ingredient.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(ingredient.created_at).toLocaleDateString("de-DE")}
                      </p>
                    </div>
                    <Badge variant="outline">{ingredient.category}</Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Keine Rohstoffe vorhanden</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
