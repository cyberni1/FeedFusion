"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Bot,
  Send,
  MessageCircle,
  Shield,
  FileText,
  AlertTriangle,
  CheckCircle,
  BookOpen,
  Scale,
  Lightbulb,
  Clock,
  User,
  Copy,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react"

interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  sources?: string[]
  category?: "law" | "nutrition" | "compliance" | "general"
}

interface ComplianceCheck {
  id: string
  rule: string
  status: "compliant" | "warning" | "violation"
  description: string
  recommendation?: string
  reference: string
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hallo! Ich bin Ihr Futtermittelrecht-Assistent. Ich helfe Ihnen bei Fragen zu:

• **EU-Verordnung 767/2009** (Kennzeichnung von Futtermitteln)
• **Zusatzstoff-Verordnungen** und Grenzwerte
• **FEDIAF-Guidelines** für Heimtierfutter
• **DLG-Positivlisten** und zugelassene Rohstoffe
• **Compliance-Checks** für Ihre Deklarationen

Stellen Sie mir gerne Ihre Frage!`,
      timestamp: new Date(),
      category: "general",
    },
  ])

  const [currentMessage, setCurrentMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const [quickQuestions] = useState([
    {
      category: "law",
      question: "Welche Angaben sind bei der Kennzeichnung von Hundefutter Pflicht?",
      icon: Scale,
    },
    {
      category: "compliance",
      question: "Ist Vitamin E in einer Dosierung von 150 mg/kg für Katzenfutter zugelassen?",
      icon: Shield,
    },
    {
      category: "nutrition",
      question: "Welche Mindestproteinwerte gelten für Welpenfutter?",
      icon: FileText,
    },
    {
      category: "law",
      question: "Wie muss ich Bio-Futtermittel kennzeichnen?",
      icon: BookOpen,
    },
    {
      category: "compliance",
      question: "Darf ich Taurin in Hundefutter verwenden?",
      icon: AlertTriangle,
    },
    {
      category: "nutrition",
      question: "Welche Zusatzstoffe sind für Senior-Hundefutter empfohlen?",
      icon: Lightbulb,
    },
  ])

  const [complianceChecks] = useState<ComplianceCheck[]>([
    {
      id: "1",
      rule: "EU-VO 767/2009 Art. 17",
      status: "compliant",
      description: "Kennzeichnung der analytischen Bestandteile vollständig",
      reference: "Artikel 17 - Analytische Bestandteile",
    },
    {
      id: "2",
      rule: "EU-VO 1831/2003",
      status: "warning",
      description: "Vitamin A Gehalt prüfen - möglicherweise über Höchstmenge",
      recommendation: "Vitamin A Gehalt auf max. 25.000 IE/kg begrenzen",
      reference: "Anhang I - Höchstmengen für Vitamine",
    },
    {
      id: "3",
      rule: "FEDIAF Guidelines 2023",
      status: "compliant",
      description: "Protein-/Energieverhältnis entspricht Empfehlungen",
      reference: "FEDIAF Nutritional Guidelines - Adult Dogs",
    },
    {
      id: "4",
      rule: "EU-VO 767/2009 Art. 15",
      status: "violation",
      description: "Fütterungshinweise unvollständig",
      recommendation: "Tägliche Fütterungsmenge und Wasserhinweis ergänzen",
      reference: "Artikel 15 - Fütterungshinweise",
    },
  ])

  const handleSendMessage = async () => {
    if (!currentMessage.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: currentMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setCurrentMessage("")
    setIsLoading(true)

    // Simuliere AI-Antwort (in echter Implementierung würde hier das AI SDK verwendet)
    setTimeout(() => {
      const aiResponse = generateAIResponse(currentMessage)
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const generateAIResponse = (question: string): ChatMessage => {
    const lowerQuestion = question.toLowerCase()

    // Beispiel-Antworten basierend auf Schlüsselwörtern
    if (lowerQuestion.includes("vitamin e") || lowerQuestion.includes("zusatzstoff")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: `**Vitamin E in Futtermitteln:**

Vitamin E (Tocopherol) ist als ernährungsphysiologischer Zusatzstoff zugelassen:

• **Höchstmenge:** 1.500 mg/kg Alleinfuttermittel (EU-VO 1831/2003)
• **Kennzeichnung:** Als "Vitamin E" oder "3a700" (E-Nummer)
• **Funktion:** Antioxidans, unterstützt Immunsystem

**Ihre Dosierung von 150 mg/kg ist vollständig konform** ✅

**Rechtliche Grundlagen:**
- EU-Verordnung 1831/2003, Anhang I
- Verordnung (EG) Nr. 1334/2003`,
        timestamp: new Date(),
        sources: ["EU-VO 1831/2003", "EU-VO 1334/2003"],
        category: "compliance",
      }
    }

    if (lowerQuestion.includes("kennzeichnung") || lowerQuestion.includes("deklaration")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: `**Pflichtangaben bei der Futtermittelkennzeichnung (EU-VO 767/2009):**

**Artikel 17 - Mindestangaben:**
• Bezeichnung des Futtermittels
• Zusammensetzung (nach absteigendem Gewicht)
• Analytische Bestandteile (Protein, Fett, Faser, Asche)
• Zusatzstoffe mit Funktionsgruppe und Menge
• Nettogewicht
• Mindesthaltbarkeitsdatum
• Name/Firma und Anschrift des Herstellers

**Artikel 15 - Fütterungshinweise:**
• Tägliche Fütterungsmenge
• Hinweis auf ständige Wasserversorgung

**Besonderheiten für Heimtierfutter:**
• Tierart und Lebensstadium angeben
• Bei Diätfuttermitteln: besondere Ernährungszwecke`,
        timestamp: new Date(),
        sources: ["EU-VO 767/2009 Art. 15", "EU-VO 767/2009 Art. 17"],
        category: "law",
      }
    }

    if (lowerQuestion.includes("taurin")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: `**Taurin in Futtermitteln:**

**Für Katzenfutter:** ✅ **Essentiell und vorgeschrieben**
• Mindestgehalt: 1.000 mg/kg Trockenfutter (FEDIAF)
• Kennzeichnung als "Taurin" oder "3a370"

**Für Hundefutter:** ⚠️ **Erlaubt, aber nicht erforderlich**
• Hunde können Taurin selbst synthetisieren
• Kann bei bestimmten Rassen (z.B. Dobermann) sinnvoll sein
• Höchstmenge: 2.500 mg/kg

**Rechtliche Einordnung:**
- Zugelassener Zusatzstoff nach EU-VO 1831/2003
- Funktionsgruppe: Ernährungsphysiologische Zusatzstoffe

**Empfehlung:** Bei Hundefutter optional, bei Katzenfutter obligatorisch.`,
        timestamp: new Date(),
        sources: ["EU-VO 1831/2003", "FEDIAF Guidelines 2023"],
        category: "compliance",
      }
    }

    // Standard-Antwort
    return {
      id: Date.now().toString(),
      role: "assistant",
      content: `Vielen Dank für Ihre Frage! Ich analysiere gerade die relevanten Rechtsgrundlagen für Sie.

Für eine präzise Antwort benötige ich möglicherweise weitere Details:
• Um welche Tierart handelt es sich?
• Welches Lebensstadium (Welpe/Adult/Senior)?
• Handelt es sich um ein Alleinfutter oder Ergänzungsfutter?

**Relevante Rechtsquellen:**
- EU-Verordnung 767/2009 (Kennzeichnung)
- EU-Verordnung 1831/2003 (Zusatzstoffe)
- FEDIAF Nutritional Guidelines
- DLG-Positivlisten

Können Sie Ihre Frage spezifizieren?`,
      timestamp: new Date(),
      sources: ["EU-VO 767/2009", "EU-VO 1831/2003", "FEDIAF Guidelines"],
      category: "general",
    }
  }

  const handleQuickQuestion = (question: string) => {
    setCurrentMessage(question)
  }

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content)
    // Hier könnte eine Toast-Nachricht angezeigt werden
  }

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case "law":
        return <Scale className="h-4 w-4" />
      case "compliance":
        return <Shield className="h-4 w-4" />
      case "nutrition":
        return <FileText className="h-4 w-4" />
      default:
        return <MessageCircle className="h-4 w-4" />
    }
  }

  const getCategoryColor = (category?: string) => {
    switch (category) {
      case "law":
        return "text-blue-600"
      case "compliance":
        return "text-green-600"
      case "nutrition":
        return "text-purple-600"
      default:
        return "text-gray-600"
    }
  }

  const getComplianceIcon = (status: string) => {
    switch (status) {
      case "compliant":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "violation":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">AI-Futtermittelrecht Assistent</h2>
          <p className="text-muted-foreground">
            Spezialisierte KI für EU-Verordnungen, Compliance-Checks und Futtermittelrecht
          </p>
        </div>
        <Badge variant="default" className="flex items-center gap-2">
          <Bot className="h-4 w-4" />
          AI-Powered
        </Badge>
      </div>

      <Tabs defaultValue="chat" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="chat">Chat-Assistent</TabsTrigger>
          <TabsTrigger value="compliance">Compliance-Check</TabsTrigger>
          <TabsTrigger value="knowledge">Wissensdatenbank</TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="space-y-6">
          <div className="lg:col-span-3">
            <Card className="h-[700px] flex flex-col">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5" />
                  Futtermittelrecht-Chat
                </CardTitle>
                <CardDescription>Stellen Sie Fragen zu EU-Verordnungen, Zusatzstoffen und Compliance</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col min-h-0">
                {/* Messages */}
                <ScrollArea ref={scrollAreaRef} className="flex-1 pr-4">
                  <div className="space-y-4 pb-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        {message.role === "assistant" && (
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                            <Bot className="h-4 w-4 text-blue-600" />
                          </div>
                        )}
                        <div
                          className={`max-w-[80%] rounded-lg p-4 ${
                            message.role === "user" ? "bg-blue-600 text-white" : "bg-gray-100 border border-gray-200"
                          }`}
                        >
                          <div className="whitespace-pre-wrap">{message.content}</div>

                          {/* Sources */}
                          {message.sources && (
                            <div className="mt-3 pt-3 border-t border-gray-300">
                              <div className="text-xs font-medium mb-2">Rechtsquellen:</div>
                              <div className="flex flex-wrap gap-1">
                                {message.sources.map((source, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {source}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Message Actions */}
                          <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-300">
                            <div className="flex items-center gap-2">
                              {getCategoryIcon(message.category)}
                              <span className={`text-xs ${getCategoryColor(message.category)}`}>
                                {message.category === "law"
                                  ? "Rechtsfrage"
                                  : message.category === "compliance"
                                    ? "Compliance"
                                    : message.category === "nutrition"
                                      ? "Ernährung"
                                      : "Allgemein"}
                              </span>
                              <span className="text-xs text-gray-500">
                                {message.timestamp.toLocaleTimeString("de-DE", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                            {message.role === "assistant" && (
                              <div className="flex gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => copyMessage(message.content)}
                                  className="h-6 w-6 p-0"
                                >
                                  <Copy className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                  <ThumbsUp className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                  <ThumbsDown className="h-3 w-3" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                        {message.role === "user" && (
                          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                            <User className="h-4 w-4 text-gray-600" />
                          </div>
                        )}
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <Bot className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="bg-gray-100 border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center gap-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                            <span className="text-sm text-gray-600">Analysiere Rechtsgrundlagen...</span>
                          </div>
                        </div>
                      </div>
                    )}
                    {/* Invisible element to scroll to */}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="mt-4 flex gap-2 flex-shrink-0">
                  <Input
                    placeholder="Stellen Sie Ihre Frage zum Futtermittelrecht..."
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} disabled={isLoading || !currentMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Questions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Häufige Fragen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickQuestions.map((q, index) => {
                  const Icon = q.icon
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full text-left h-auto p-3 justify-start"
                      onClick={() => handleQuickQuestion(q.question)}
                    >
                      <div className="flex items-start gap-2">
                        <Icon className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{q.question}</span>
                      </div>
                    </Button>
                  )
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Expertise-Bereiche</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Scale className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">EU-Verordnung 767/2009</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Zusatzstoff-Verordnungen</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-purple-500" />
                  <span className="text-sm">FEDIAF Guidelines</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-orange-500" />
                  <span className="text-sm">DLG-Positivlisten</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Automatische Compliance-Prüfung
              </CardTitle>
              <CardDescription>Überprüfung Ihrer aktuellen Rezeptur auf Rechtskonformität</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceChecks.map((check) => (
                  <div key={check.id} className="border rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      {getComplianceIcon(check.status)}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{check.rule}</h4>
                          <Badge
                            variant={
                              check.status === "compliant"
                                ? "default"
                                : check.status === "warning"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {check.status === "compliant"
                              ? "Konform"
                              : check.status === "warning"
                                ? "Warnung"
                                : "Verstoß"}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{check.description}</p>
                        {check.recommendation && (
                          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-2">
                            <p className="text-sm text-yellow-800">
                              <strong>Empfehlung:</strong> {check.recommendation}
                            </p>
                          </div>
                        )}
                        <div className="text-xs text-gray-500">
                          <strong>Referenz:</strong> {check.reference}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="knowledge" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-blue-500" />
                  EU-Verordnungen
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <strong>767/2009:</strong> Kennzeichnung von Futtermitteln
                </div>
                <div className="text-sm">
                  <strong>1831/2003:</strong> Zusatzstoffe in der Tierernährung
                </div>
                <div className="text-sm">
                  <strong>183/2005:</strong> Futtermittelhygiene
                </div>
                <div className="text-sm">
                  <strong>1829/2003:</strong> Genetisch veränderte Futtermittel
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-purple-500" />
                  FEDIAF Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <strong>Nutritional Guidelines:</strong> Nährstoffempfehlungen
                </div>
                <div className="text-sm">
                  <strong>Code of Good Practice:</strong> Qualitätsstandards
                </div>
                <div className="text-sm">
                  <strong>Labelling Guidelines:</strong> Kennzeichnungsrichtlinien
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-orange-500" />
                  DLG-Standards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <strong>Positivlisten:</strong> Zugelassene Rohstoffe
                </div>
                <div className="text-sm">
                  <strong>Qualitätskriterien:</strong> Bewertungsstandards
                </div>
                <div className="text-sm">
                  <strong>Prüfrichtlinien:</strong> Testverfahren
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Aktuelle Rechtsupdates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-blue-500 mt-1" />
                  <div>
                    <h4 className="font-medium">Neue Zusatzstoff-Zulassungen 2024</h4>
                    <p className="text-sm text-gray-600">
                      Aktualisierte Liste zugelassener Zusatzstoffe nach EU-VO 1831/2003
                    </p>
                    <span className="text-xs text-gray-500">15. Januar 2024</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-medium">FEDIAF Guidelines Update</h4>
                    <p className="text-sm text-gray-600">Überarbeitete Nährstoffempfehlungen für Heimtierfutter</p>
                    <span className="text-xs text-gray-500">8. Januar 2024</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
