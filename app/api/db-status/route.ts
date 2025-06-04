import { NextResponse } from "next/server"
import { getDatabaseStatus } from "@/lib/database"

export async function GET() {
  try {
    const status = getDatabaseStatus()

    return NextResponse.json({
      connected: status.available,
      invalid: status.isPreview,
      message: status.message,
      timestamp: new Date().toISOString(),
      provider: "Upstash Redis",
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
