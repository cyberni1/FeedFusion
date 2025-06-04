import { NextResponse } from "next/server"
import { isDatabaseConnected } from "@/lib/database"

export async function GET() {
  try {
    const dbUrl = process.env.DATABASE_URL || ""
    const isConnected = isDatabaseConnected()
    const isInvalid = dbUrl && !dbUrl.startsWith("postgresql://")

    // Extrahiere den Datenbanknamen aus der URL, wenn möglich
    let database = null
    if (dbUrl && dbUrl.startsWith("postgresql://")) {
      const urlParts = dbUrl.split("/")
      database = urlParts[urlParts.length - 1].split("?")[0]
    }

    return NextResponse.json({
      connected: isConnected,
      invalid: isInvalid,
      database: isConnected ? database : null,
      error: isInvalid ? "Ungültige DATABASE_URL" : !dbUrl ? "DATABASE_URL nicht gesetzt" : null,
    })
  } catch (error) {
    return NextResponse.json(
      {
        connected: false,
        error: error instanceof Error ? error.message : "Unbekannter Fehler",
      },
      { status: 500 },
    )
  }
}
