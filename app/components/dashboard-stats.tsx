import { getIngredients, getRecipes } from "@/lib/upstash"

async function getDashboardStats() {
  try {
    const ingredients = await getIngredients()
    const recipes = await getRecipes()

    return {
      totalIngredients: ingredients.length,
      totalRecipes: recipes.length,
      activeIngredients: ingredients.filter((i) => i.status === "active").length,
      lastUpdated: new Date().toISOString(),
    }
  } catch (error) {
    console.error("Error getting dashboard stats:", error)
    return {
      totalIngredients: 0,
      totalRecipes: 0,
      activeIngredients: 0,
      lastUpdated: new Date().toISOString(),
    }
  }
}

export default async function DashboardStats() {
  const stats = await getDashboardStats()

  return (
    <div className="stats shadow">
      <div className="stat">
        <div className="stat-title">Total Ingredients</div>
        <div className="stat-value">{stats.totalIngredients}</div>
      </div>

      <div className="stat">
        <div className="stat-title">Total Recipes</div>
        <div className="stat-value">{stats.totalRecipes}</div>
      </div>

      <div className="stat">
        <div className="stat-title">Active Ingredients</div>
        <div className="stat-value">{stats.activeIngredients}</div>
      </div>

      <div className="stat">
        <div className="stat-title">Last Updated</div>
        <div className="stat-value">{stats.lastUpdated}</div>
      </div>
    </div>
  )
}
