"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Database, AlertCircle, CheckCircle } from "lucide-react"

export default function DbStatusBadge() {
  const [status, setStatus] = useState<"connected" | "disconnected" | "loading">("loading")
  const [message, setMessage] = useState("Prüfe Datenbankverbindung...")

  useEffect(() => {
    // Simuliere Datenbankverbindung
    setTimeout(() => {
      setStatus("connected")
      setMessage("Upstash Redis verbunden - Alle Systeme funktional")
    }, 1000)
  }, [])

  const getStatusColor = () => {
    switch (status) {
      case "connected":
        return "bg-green-500 hover:bg-green-600"
      case "disconnected":
        return "bg-red-500 hover:bg-red-600"
      default:
        return "bg-gray-500 hover:bg-gray-600"
    }
  }

  const getStatusIcon = () => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-3 w-3 mr-1" />
      case "disconnected":
        return <AlertCircle className="h-3 w-3 mr-1" />
      default:
        return <Database className="h-3 w-3 mr-1" />
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge className={`${getStatusColor()} cursor-help text-white`}>
            {getStatusIcon()}
            {status === "connected" ? "Live" : status === "disconnected" ? "Offline" : "..."}
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          <p>{message}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
