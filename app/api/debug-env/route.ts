import { NextResponse } from "next/server"

export async function GET() {
  const dbUrl = process.env.DATABASE_URL

  return NextResponse.json({
    hasDbUrl: !!dbUrl,
    dbUrlPrefix: dbUrl ? dbUrl.substring(0, 20) + "..." : "nicht gesetzt",
    isValidFormat: dbUrl ? dbUrl.startsWith("postgresql://") : false,
    timestamp: new Date().toISOString(),
  })
}
