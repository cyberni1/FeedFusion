import { NextResponse } from "next/server"
import { getIngredients, seedSampleData } from "@/lib/upstash"

export async function GET(request: Request) {
  try {
    // URL-Parameter auslesen
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search") || ""
    const category = searchParams.get("category") || "all"

    // Daten abrufen
    let ingredients = await getIngredients()

    // Wenn keine Daten vorhanden sind, Beispieldaten einfügen
    if (ingredients.length === 0) {
      await seedSampleData()
      ingredients = await getIngredients()
    }

    // Filtern nach Suchbegriff und Kategorie
    if (search || (category && category !== "all")) {
      ingredients = ingredients.filter((ingredient) => {
        const matchesSearch = search
          ? ingredient.name.toLowerCase().includes(search.toLowerCase()) ||
            (ingredient.supplier && ingredient.supplier.toLowerCase().includes(search.toLowerCase()))
          : true

        const matchesCategory = category && category !== "all" ? ingredient.category === category : true

        return matchesSearch && matchesCategory
      })
    }

    return NextResponse.json(ingredients)
  } catch (error) {
    console.error("Error fetching ingredients:", error)
    return NextResponse.json({ error: "Fehler beim Abrufen der Zutaten" }, { status: 500 })
  }
}
