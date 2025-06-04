"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Database, AlertCircle } from "lucide-react"

export default function DbStatusBadge() {
  const [status, setStatus] = useState<"connected" | "disconnected" | "invalid" | "loading">("loading")
  const [message, setMessage] = useState("Prüfe Datenbankverbindung...")

  useEffect(() => {
    async function checkDbConnection() {
      try {
        const response = await fetch("/api/db-status")
        const data = await response.json()

        if (data.connected) {
          setStatus("connected")
          setMessage(`Neon PostgreSQL Datenbank verbunden: ${data.database || "neondb"}`)
        } else if (data.invalid) {
          setStatus("invalid")
          setMessage("Ungültige DATABASE_URL: Muss mit postgresql:// beginnen")
        } else {
          setStatus("disconnected")
          setMessage(data.error || "Datenbank nicht verbunden")
        }
      } catch (error) {
        setStatus("disconnected")
        setMessage("Fehler beim Prüfen der Datenbankverbindung")
      }
    }

    checkDbConnection()
  }, [])

  const getStatusColor = () => {
    switch (status) {
      case "connected":
        return "bg-green-500 hover:bg-green-600"
      case "invalid":
        return "bg-orange-500 hover:bg-orange-600"
      case "disconnected":
        return "bg-red-500 hover:bg-red-600"
      default:
        return "bg-gray-500 hover:bg-gray-600"
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge className={`${getStatusColor()} cursor-help`}>
            {status === "connected" ? <Database className="h-3 w-3 mr-1" /> : <AlertCircle className="h-3 w-3 mr-1" />}
            {status === "connected" ? "Live" : status === "invalid" ? "Ungültig" : "Offline"}
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          <p>{message}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
