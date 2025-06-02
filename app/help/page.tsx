"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Database,
  Calculator,
  FileText,
  Euro,
  Github,
  Upload,
  Search,
  Plus,
  Target,
  Shield,
  Printer,
  BarChart3,
  CheckCircle,
  Save,
  Copy,
  ArrowLeft,
} from "lucide-react"

export default function HelpPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f0ebe5" }}>
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="outline" onClick={() => window.history.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Zurück
            </Button>
            <img src="/images/feedfusion-logo.png" alt="FeedFusion Logo" className="h-20 w-auto" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">FeedFusion Hilfe & Dokumentation</h1>
          <p className="text-lg text-gray-600">Umfassende Anleitung zu allen Funktionen der FeedFusion Software</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Übersicht</TabsTrigger>
            <TabsTrigger value="stammdaten">Stammdaten</TabsTrigger>
            <TabsTrigger value="rezeptur">Rezeptur</TabsTrigger>
            <TabsTrigger value="deklaration">Deklaration</TabsTrigger>
            <TabsTrigger value="kalkulation">Kalkulation</TabsTrigger>
            <TabsTrigger value="git">Git-Integration</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Was ist FeedFusion?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">
                  FeedFusion ist eine umfassende Software-Lösung für die Futtermittelindustrie, die alle Aspekte der
                  Rezepturentwicklung, Kostenkalkulation und rechtssicheren Deklaration abdeckt. Die Software entspricht
                  den Anforderungen der EU-Verordnung (EG) Nr. 767/2009 und bietet moderne Funktionen für die
                  professionelle Futtermittelproduktion.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Hauptfunktionen</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Stammdatenverwaltung für Rohstoffe</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Automatische Rezepturberechnung</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Rechtskonforme Deklarationserstellung</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Umfassende Kostenkalkulation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Git-basierte Versionskontrolle</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Zielgruppen</h3>
                    <div className="space-y-2">
                      <Badge variant="outline">Futtermittelhersteller</Badge>
                      <Badge variant="outline">Tierernährungsberater</Badge>
                      <Badge variant="outline">Qualitätsmanager</Badge>
                      <Badge variant="outline">Produktentwickler</Badge>
                      <Badge variant="outline">Regulatory Affairs</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Erste Schritte</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                        1
                      </span>
                      <h4 className="font-medium">Rohstoffe anlegen</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Beginnen Sie mit der Erfassung Ihrer Rohstoffe in der Stammdatenverwaltung
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                        2
                      </span>
                      <h4 className="font-medium">Rezeptur erstellen</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Entwickeln Sie Ihre erste Rezeptur mit dem Rezeptur-Calculator
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                        3
                      </span>
                      <h4 className="font-medium">Deklaration generieren</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Erstellen Sie automatisch rechtskonforme Produktdeklarationen
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stammdaten" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Stammdatenverwaltung
                </CardTitle>
                <CardDescription>Verwaltung aller Rohstoffe und deren Nährwerte</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Funktionen im Detail</h3>

                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Plus className="h-4 w-4" />
                        Rohstoff manuell anlegen
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Erfassen Sie Rohstoffe direkt über das Eingabeformular. Geben Sie alle relevanten Nährwerte,
                        Preise und Lieferanteninformationen ein.
                      </p>
                    </div>

                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Upload className="h-4 w-4" />
                        PDF-Upload & Analyse
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Laden Sie Produktdatenblätter als PDF hoch. Die Software extrahiert automatisch Nährwerte und
                        Produktinformationen mittels KI-gestützter Analyse.
                      </p>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Search className="h-4 w-4" />
                        Suche & Filter
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Durchsuchen Sie Ihre Rohstoffdatenbank nach Namen, Lieferanten oder Kategorien. Nutzen Sie
                        Filter für eine gezielte Auswahl.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2">Unterstützte Rohstofftypen</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>• Einzelfuttermittel</div>
                    <div>• Futtermittelzusatzstoffe</div>
                    <div>• Einzelfuttermischungen</div>
                    <div>• Premixe</div>
                    <div>• Vitamin-Premixe</div>
                    <div>• Mineral-Premixe</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rezeptur" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Rezeptur-Calculator
                </CardTitle>
                <CardDescription>Entwicklung und Optimierung von Futtermittelrezepturen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Kernfunktionen</h3>

                  <div className="space-y-4">
                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Plus className="h-4 w-4" />
                        Rohstoffzusammensetzung
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Wählen Sie Rohstoffe aus der Datenbank oder geben Sie eigene ein. Definieren Sie prozentuale
                        Anteile mit Präzision bis auf 0,01%.
                      </p>
                    </div>

                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Automatisches Tuning
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Ein Klick genügt: Die Software stimmt Ihre Rezeptur automatisch auf exakt 100,00% ab, indem der
                        Rohstoff mit dem höchsten Anteil angepasst wird.
                      </p>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <BarChart3 className="h-4 w-4" />
                        Nährwert-Analyse
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Echtzeit-Berechnung aller Nährwerte mit Zielwert-Vergleich. Visuelle Anzeige ob Werte im
                        gewünschten Bereich liegen.
                      </p>
                    </div>

                    <div className="border-l-4 border-orange-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Euro className="h-4 w-4" />
                        Kostenkalkulation
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Automatische Berechnung der Rohstoffkosten pro kg basierend auf aktuellen Einkaufspreisen und
                        Mischungsverhältnissen.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">Validierung & Qualitätskontrolle</h4>
                  <div className="space-y-2 text-sm text-green-700">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      <span>Automatische Prüfung auf 100% Gesamtanteil</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      <span>Nährwert-Zielbereich Überwachung</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      <span>Warnung bei kritischen Abweichungen</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deklaration" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Deklarationsgenerator
                </CardTitle>
                <CardDescription>Automatische Erstellung rechtskonformer Futtermitteldeklarationen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Rechtssichere Deklaration</h3>

                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        EU-Verordnung 767/2009 konform
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Alle Deklarationen entsprechen automatisch den Anforderungen der EU-Verordnung über die
                        Kennzeichnung von Futtermitteln.
                      </p>
                    </div>

                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Vollständige Produktinformationen
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Automatische Generierung aller erforderlichen Angaben: Zusammensetzung, analytische
                        Bestandteile, Zusatzstoffe, Fütterungshinweise.
                      </p>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Printer className="h-4 w-4" />
                        Export-Funktionen
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Export als PDF, Word-Dokument, Etikettenvorlage oder XML für ERP-Systeme. Direkte
                        Druckvorbereitung möglich.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Enthaltene Bereiche</h4>
                    <div className="space-y-1 text-sm text-blue-700">
                      <div>• Produktbezeichnung & Hersteller</div>
                      <div>• Zusammensetzung (nach Gewicht sortiert)</div>
                      <div>• Analytische Bestandteile</div>
                      <div>• Zusatzstoffe mit E-Nummern</div>
                      <div>• Fütterungsempfehlungen</div>
                      <div>• Lagerungshinweise</div>
                      <div>• Chargennummer & Haltbarkeit</div>
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-medium text-green-800 mb-2">Compliance-Prüfung</h4>
                    <div className="space-y-1 text-sm text-green-700">
                      <div>• Zusatzstoff-Verordnung</div>
                      <div>• Rückverfolgbarkeit</div>
                      <div>• HACCP-Konformität</div>
                      <div>• Allergenkennzeichnung</div>
                      <div>• Automatische Validierung</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="kalkulation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Euro className="h-5 w-5" />
                  Kalkulationsmodul
                </CardTitle>
                <CardDescription>Umfassende Produktionskosten-Kalkulation und Preisoptimierung</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Kostenanalyse</h3>

                  <div className="space-y-4">
                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <BarChart3 className="h-4 w-4" />
                        Detaillierte Kostenaufschlüsselung
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Vollständige Aufschlüsselung aller Kostenfaktoren: Rohstoffe, Produktion, Verpackung, Personal,
                        Gemeinkosten, Qualitätskontrolle und Logistik.
                      </p>
                    </div>

                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Szenario-Analyse
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Vergleich verschiedener Produktions- und Preisszenarien (konservativ, realistisch, optimistisch)
                        mit automatischer ROI-Berechnung.
                      </p>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <BarChart3 className="h-4 w-4" />
                        Marktpositionierung
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Automatischer Vergleich mit Wettbewerbern, Marktanalyse und Preisempfehlungen basierend auf
                        Qualität und Positionierung.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-medium text-green-800 mb-2">Kurzfristige Optimierung</h4>
                    <div className="space-y-1 text-sm text-green-700">
                      <div>• Lieferantenverhandlungen</div>
                      <div>• Verpackungsoptimierung</div>
                      <div>• Produktionsplanung</div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Mittelfristige Strategien</h4>
                    <div className="space-y-1 text-sm text-blue-700">
                      <div>• Automatisierung</div>
                      <div>• Produktvarianten</div>
                      <div>• Direktvertrieb aufbauen</div>
                    </div>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-medium text-purple-800 mb-2">Langfristige Ziele</h4>
                    <div className="space-y-1 text-sm text-purple-700">
                      <div>• Marktexpansion</div>
                      <div>• Neue Produktlinien</div>
                      <div>• Vertikale Integration</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="git" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Github className="h-5 w-5" />
                  Git-Integration
                </CardTitle>
                <CardDescription>Versionskontrolle und Zusammenarbeit für Ihre Futtermitteldaten</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Professionelle Versionskontrolle</h3>

                  <div className="space-y-4">
                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Save className="h-4 w-4" />
                        Automatische Versionierung
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Alle Änderungen an Rezepturen und Rohstoffen werden automatisch versioniert. Vollständige
                        Nachverfolgung aller Modifikationen mit Zeitstempel und Autor.
                      </p>
                    </div>

                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Github className="h-4 w-4" />
                        Branch-Management
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Arbeiten Sie parallel an verschiedenen Rezepturvarianten. Erstellen Sie Entwicklungszweige für
                        neue Produktlinien oder Optimierungen.
                      </p>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Copy className="h-4 w-4" />
                        Team-Kollaboration
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Mehrere Entwickler können gleichzeitig an Rezepturen arbeiten. Pull Requests ermöglichen
                        kontrollierte Integration von Änderungen.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-800 mb-2">Git-Workflow Funktionen</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Commit & Push</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Branch-Erstellung</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Merge-Konflikte lösen</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Pull Requests</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Commit-Historie</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Remote-Synchronisation</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Support Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Weitere Unterstützung benötigt?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Technischer Support</h4>
                <p className="text-sm text-gray-600 mb-3">Bei technischen Fragen oder Problemen</p>
                <Button variant="outline">Support kontaktieren</Button>
              </div>

              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Schulungen</h4>
                <p className="text-sm text-gray-600 mb-3">Individuelle Schulungen für Ihr Team</p>
                <Button variant="outline">Schulung anfragen</Button>
              </div>

              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Feature-Wünsche</h4>
                <p className="text-sm text-gray-600 mb-3">Vorschläge für neue Funktionen</p>
                <Button variant="outline">Feedback senden</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
