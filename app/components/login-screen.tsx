"use client"
import { useState } from "react"
import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Lock, User, Eye, EyeOff } from "lucide-react"

interface LoginScreenProps {
  onLogin: (username: string) => void
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const validCredentials = [
    { username: "napema", password: "pirmasens" },
    { username: "bernhard", password: "futter" },
  ]

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simuliere Ladezeit
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const isValid = validCredentials.some((cred) => cred.username === username && cred.password === password)

    if (isValid) {
      onLogin(username)
    } else {
      setError("Ungültige Anmeldedaten. Bitte versuchen Sie es erneut.")
    }

    setIsLoading(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Sehr durchsichtiger Hintergrund */}
      <div
        className="absolute inset-0 bg-white/5 backdrop-blur-sm"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Sehr durchsichtige Login-Card */}
      <Card className="w-full max-w-md mx-4 shadow-lg border-white/10 bg-white/15 backdrop-blur-sm">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500/80 to-purple-600/80 rounded-full flex items-center justify-center">
            <Lock className="h-8 w-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-gray-900">FeedFusion Login</CardTitle>
            <CardDescription className="text-gray-700 mt-2">
              Melden Sie sich an, um auf das Futtermittel-Management-System zuzugreifen
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-medium text-gray-800">
                Benutzername
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10 h-11 bg-white/30 border-white/30 placeholder-gray-500"
                  placeholder="Benutzername eingeben"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-gray-800">
                Passwort
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 h-11 bg-white/30 border-white/30 placeholder-gray-500"
                  placeholder="Passwort eingeben"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <Alert variant="destructive" className="bg-red-500/30 border-red-500/30">
                <AlertDescription className="text-red-900">{error}</AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-blue-500/90 to-purple-600/90 hover:from-blue-600/90 hover:to-purple-700/90 text-white font-medium"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Anmeldung läuft...
                </div>
              ) : (
                "Anmelden"
              )}
            </Button>
          </form>

          {/* Demo-Hinweise */}
          <div className="mt-6 p-4 bg-blue-50/40 rounded-lg border border-blue-200/40">
            <h4 className="text-sm font-medium text-blue-900 mb-2">Demo-Zugänge:</h4>
            <div className="text-xs text-blue-800 space-y-1">
              <div>
                👤 <strong>napema</strong> / pirmasens
              </div>
              <div>
                👤 <strong>bernhard</strong> / futter
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
