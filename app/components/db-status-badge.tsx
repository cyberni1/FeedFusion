"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Database } from "lucide-react"

export default function DbStatusBadge() {
  const [dbStatus, setDbStatus] = useState<"connected" | "disconnected" | "checking">("checking")

  useEffect(() => {
    // Hier könnte später eine echte Prüfung der Datenbankverbindung erfolgen
    // Für jetzt simulieren wir eine Verbindungsprüfung
    const timer = setTimeout(() => {
      setDbStatus("disconnected")
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex items-center gap-2">
      <Database className="h-4 w-4" />
      <Badge variant={dbStatus === "connected" ? "default" : "secondary"}>
        {dbStatus === "checking"
          ? "Prüfe Datenbank..."
          : dbStatus === "connected"
            ? "Datenbank verbunden"
            : "Lokaler Modus"}
      </Badge>
    </div>
  )
}
