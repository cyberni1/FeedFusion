"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Bot,
  Send,
  Lightbulb,
  Calculator,
  Shield,
  TrendingUp,
  MessageCircle,
  Sparkles,
  Brain,
  Target,
} from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  suggestions?: string[]
}

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hallo! Ich bin Ihr FeedFusion AI-Assistent. Ich kann Ihnen bei der Rezepturoptimierung, Nährwertanalyse, Compliance-Prüfung und Kostenoptimierung helfen. Wie kann ich Ihnen heute behilflich sein?",
      timestamp: new Date(),
      suggestions: ["Rezeptur optimieren", "Nährwerte analysieren", "Kosten berechnen", "Compliance prüfen"],
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const quickActions = [
    {
      icon: <Calculator className="h-5 w-5" />,
      title: "Rezepturoptimierung",
      description: "Optimieren Sie Ihre Rezepturen für bessere Nährwerte",
      action: "Wie kann ich meine Hundefutter-Rezeptur für bessere Proteinwerte optimieren?",
    },
    {
      icon: <TrendingUp className="h-5 w-5" />,
      title: "Nährwertanalyse",
      description: "Analysieren Sie die Nährwerte Ihrer Rezepturen",
      action: "Analysiere die Nährwerte meiner Premium Adult Rezeptur",
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: "Compliance-Prüfung",
      description: "Prüfen Sie die EU-Konformität Ihrer Deklarationen",
      action: "Prüfe meine Deklaration auf EU-Konformität",
    },
    {
      icon: <TrendingUp className="h-5 w-5" />,
      title: "Kostenoptimierung",
      description: "Reduzieren Sie Kosten bei gleichbleibender Qualität",
      action: "Wie kann ich die Kosten meiner Rezeptur reduzieren?",
    },
  ]

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simuliere AI-Antwort
    setTimeout(() => {
      const aiResponse = generateAIResponse(content)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: aiResponse.content,
        timestamp: new Date(),
        suggestions: aiResponse.suggestions,
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const generateAIResponse = (userInput: string): { content: string; suggestions?: string[] } => {
    const input = userInput.toLowerCase()

    if (input.includes("rezeptur") && input.includes("optimier")) {
      return {
        content: `Für die Rezepturoptimierung empfehle ich folgende Schritte:

1. **Proteingehalt erhöhen**: Ersetzen Sie 5% Reis durch Hühnerfleischmehl
2. **Verdaulichkeit verbessern**: Fügen Sie 2% Rübentrockenschnitzel hinzu
3. **Kosten reduzieren**: Verwenden Sie 10% Mais statt teurem Weizen

**Vorgeschlagene Anpassungen:**
- Hühnerfleischmehl: 35% → 40%
- Reis: 25% → 20%
- Mais: 15% → 25%

Dies würde den Proteingehalt von 26.8% auf 28.5% erhöhen und die Kosten um ca. 8% reduzieren.`,
        suggestions: [
          "Berechne neue Nährwerte",
          "Zeige Kostenvergleich",
          "Erstelle optimierte Rezeptur",
          "Prüfe EU-Konformität",
        ],
      }
    }

    if (input.includes("nährwert") && input.includes("analys")) {
      return {
        content: `**Nährwertanalyse Ihrer Premium Adult Rezeptur:**

📊 **Aktuelle Werte:**
- Rohprotein: 26.8% ✅ (Zielbereich: 22-30%)
- Rohfett: 14.2% ✅ (Zielbereich: 10-18%)
- Rohfaser: 3.1% ✅ (Zielbereich: 2-5%)
- Rohasche: 7.8% ✅ (Zielbereich: 5-10%)

🎯 **Bewertung:**
- Sehr gute Proteinqualität durch Hühnerfleischmehl
- Ausgewogenes Fett-Protein-Verhältnis
- Optimale Faserversorgung für Verdauung

💡 **Verbesserungsvorschläge:**
- Omega-3-Fettsäuren durch Lachsöl ergänzen
- Antioxidantien durch Vitamin E erhöhen`,
        suggestions: [
          "Optimiere Omega-3-Gehalt",
          "Berechne Energiegehalt",
          "Vergleiche mit Konkurrenz",
          "Erstelle Deklaration",
        ],
      }
    }

    if (input.includes("compliance") || input.includes("konformität")) {
      return {
        content: `**EU-Compliance-Prüfung abgeschlossen:**

✅ **Bestanden:**
- Kennzeichnung gemäß VO (EG) Nr. 767/2009
- Analytische Bestandteile vollständig
- Zusatzstoffe mit korrekten E-Nummern
- Fütterungshinweise mit Wasserversorgung

⚠️ **Empfehlungen:**
- Mindesthaltbarkeitsdatum präziser angeben
- Lagerhinweise erweitern
- Chargennummer-Format standardisieren

🛡️ **Compliance-Score: 96/100**

Ihre Deklaration ist EU-konform und marktfähig!`,
        suggestions: [
          "Verbessere Lagerhinweise",
          "Standardisiere Chargennummern",
          "Exportiere Deklaration",
          "Prüfe weitere Rezepturen",
        ],
      }
    }

    if (input.includes("kosten") && (input.includes("reduzier") || input.includes("optimier"))) {
      return {
        content: `**Kostenoptimierungs-Analyse:**

💰 **Aktuelle Kosten:** €2.45/kg

🔍 **Einsparpotentiale:**
1. **Rohstoffsubstitution** (-12%): Mais statt Weizen
2. **Mengenstaffelung** (-8%): Größere Einkaufsmengen
3. **Saisonale Beschaffung** (-5%): Günstigere Erntezeiten

📊 **Optimierte Kostenstruktur:**
- Rohstoffe: €1.85/kg (vorher €2.10/kg)
- Produktion: €0.35/kg
- Verpackung: €0.15/kg
- **Gesamt: €2.35/kg** (Einsparung: €0.10/kg)

Bei 1000kg Produktion = €100 Ersparnis pro Charge!`,
        suggestions: [
          "Zeige Substitutionsoptionen",
          "Berechne Jahreseinsparung",
          "Finde günstigere Lieferanten",
          "Erstelle Kostenvergleich",
        ],
      }
    }

    // Standard-Antwort
    return {
      content: `Ich verstehe Ihre Anfrage und kann Ihnen in folgenden Bereichen helfen:

🔬 **Rezepturoptimierung**: Verbessern Sie Nährwerte und Kosten
📊 **Nährwertanalyse**: Detaillierte Bewertung Ihrer Formulierungen  
🛡️ **Compliance-Prüfung**: EU-Konformität sicherstellen
💰 **Kostenoptimierung**: Einsparungspotentiale identifizieren

Können Sie mir mehr Details zu Ihrem spezifischen Anliegen geben?`,
      suggestions: ["Rezeptur analysieren", "Kosten berechnen", "Deklaration prüfen", "Rohstoffe vergleichen"],
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            FeedFusion AI-Assistent
            <Badge variant="default" className="bg-blue-600 ml-auto">
              <Sparkles className="h-3 w-3 mr-1" />
              KI-gestützt
            </Badge>
          </CardTitle>
          <CardDescription>
            Intelligente Unterstützung für Rezepturoptimierung, Nährwertanalyse und Compliance-Prüfung
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat-Bereich */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Chat
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              {/* Nachrichten */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.type === "user" ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <div className="whitespace-pre-wrap">{message.content}</div>
                      {message.suggestions && (
                        <div className="mt-3 space-y-1">
                          {message.suggestions.map((suggestion, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              className="mr-2 mb-1 text-xs"
                              onClick={() => handleSendMessage(suggestion)}
                            >
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg p-3">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Eingabefeld */}
              <div className="flex gap-2">
                <Input
                  placeholder="Fragen Sie den AI-Assistenten..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage(inputMessage)}
                />
                <Button onClick={() => handleSendMessage(inputMessage)}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Schnellaktionen */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Schnellaktionen
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start h-auto p-3"
                  onClick={() => handleSendMessage(action.action)}
                >
                  <div className="flex items-start gap-3">
                    {action.icon}
                    <div className="text-left">
                      <div className="font-medium">{action.title}</div>
                      <div className="text-xs text-muted-foreground">{action.description}</div>
                    </div>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                AI-Funktionen
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Rezepturoptimierung</span>
                <Badge variant="default" className="bg-green-600">
                  Aktiv
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Nährwertanalyse</span>
                <Badge variant="default" className="bg-green-600">
                  Aktiv
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Kostenoptimierung</span>
                <Badge variant="default" className="bg-green-600">
                  Aktiv
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Compliance-Prüfung</span>
                <Badge variant="default" className="bg-green-600">
                  Aktiv
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Marktanalyse</span>
                <Badge variant="secondary">Beta</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Heute verfügbar
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div>✅ 50 Optimierungsvorschläge</div>
              <div>✅ 25 Nährwertanalysen</div>
              <div>✅ 15 Compliance-Checks</div>
              <div>✅ 10 Kostenberechnungen</div>
              <div className="text-muted-foreground">Zurückgesetzt um Mitternacht</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
