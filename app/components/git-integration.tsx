"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Github,
  GitBranch,
  GitCommit,
  GitMerge,
  GitPullRequest,
  Clock,
  User,
  FileText,
  Plus,
  Eye,
  Download,
  Upload,
  Settings,
  Shield,
  Activity,
} from "lucide-react"

interface Commit {
  id: string
  message: string
  author: string
  date: string
  branch: string
  files: string[]
  type: "recipe" | "ingredient" | "declaration"
}

interface Branch {
  name: string
  lastCommit: string
  author: string
  status: "active" | "merged" | "draft"
}

export default function GitIntegration() {
  const [selectedBranch, setSelectedBranch] = useState("main")
  const [commitMessage, setCommitMessage] = useState("")

  const commits: Commit[] = [
    {
      id: "a1b2c3d",
      message: "Neue Premium Adult Rezeptur hinzugefügt",
      author: "B.Ehmer",
      date: "2024-01-15 14:30",
      branch: "main",
      files: ["recipes/premium-adult.json", "declarations/premium-adult-decl.pdf"],
      type: "recipe",
    },
    {
      id: "e4f5g6h",
      message: "Hühnerfleischmehl Nährwerte aktualisiert",
      author: "B.Ehmer",
      date: "2024-01-15 10:15",
      branch: "main",
      files: ["ingredients/chicken-meal.json"],
      type: "ingredient",
    },
    {
      id: "i7j8k9l",
      message: "Senior Light Deklaration EU-konform gemacht",
      author: "B.Ehmer",
      date: "2024-01-14 16:45",
      branch: "compliance-update",
      files: ["declarations/senior-light-decl.pdf", "templates/eu-template.json"],
      type: "declaration",
    },
    {
      id: "m0n1o2p",
      message: "Bio-Reis Rohstoff hinzugefügt",
      author: "B.Ehmer",
      date: "2024-01-14 09:20",
      branch: "main",
      files: ["ingredients/bio-rice.json"],
      type: "ingredient",
    },
  ]

  const branches: Branch[] = [
    {
      name: "main",
      lastCommit: "a1b2c3d",
      author: "B.Ehmer",
      status: "active",
    },
    {
      name: "compliance-update",
      lastCommit: "i7j8k9l",
      author: "B.Ehmer",
      status: "active",
    },
    {
      name: "cost-optimization",
      lastCommit: "q3r4s5t",
      author: "B.Ehmer",
      status: "draft",
    },
    {
      name: "feature/new-vitamins",
      lastCommit: "u6v7w8x",
      author: "B.Ehmer",
      status: "merged",
    },
  ]

  const pendingChanges = [
    { file: "recipes/puppy-starter.json", status: "modified", type: "recipe" },
    { file: "ingredients/salmon-oil.json", status: "added", type: "ingredient" },
    { file: "declarations/puppy-starter-decl.pdf", status: "modified", type: "declaration" },
  ]

  const getCommitTypeIcon = (type: string) => {
    switch (type) {
      case "recipe":
        return <FileText className="h-4 w-4 text-green-500" />
      case "ingredient":
        return <Plus className="h-4 w-4 text-blue-500" />
      case "declaration":
        return <Shield className="h-4 w-4 text-purple-500" />
      default:
        return <GitCommit className="h-4 w-4" />
    }
  }

  const getBranchStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "merged":
        return "bg-gray-100 text-gray-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getFileStatusColor = (status: string) => {
    switch (status) {
      case "added":
        return "text-green-600"
      case "modified":
        return "text-yellow-600"
      case "deleted":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Github className="h-5 w-5" />
            Git-Integration
            <Badge variant="default" className="bg-green-600 ml-auto">
              Verbunden
            </Badge>
          </CardTitle>
          <CardDescription>Versionskontrolle für Rezepturen, Rohstoffe und Deklarationen</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4" />
              <span className="font-medium">Branch:</span>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="border rounded px-2 py-1"
              >
                {branches.map((branch) => (
                  <option key={branch.name} value={branch.name}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </div>
            <Button variant="outline" size="sm">
              <GitPullRequest className="h-4 w-4 mr-2" />
              Pull Request
            </Button>
            <Button variant="outline" size="sm">
              <GitMerge className="h-4 w-4 mr-2" />
              Merge
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="commits" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="commits">Commits</TabsTrigger>
          <TabsTrigger value="branches">Branches</TabsTrigger>
          <TabsTrigger value="changes">Änderungen</TabsTrigger>
          <TabsTrigger value="settings">Einstellungen</TabsTrigger>
        </TabsList>

        <TabsContent value="commits" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitCommit className="h-5 w-5" />
                Commit-Historie
              </CardTitle>
              <CardDescription>Verlauf aller Änderungen an Rezepturen und Rohstoffen</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {commits.map((commit) => (
                  <div key={commit.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getCommitTypeIcon(commit.type)}
                          <span className="font-medium">{commit.message}</span>
                          <Badge variant="outline" className="text-xs">
                            {commit.id}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {commit.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {commit.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitBranch className="h-3 w-3" />
                            {commit.branch}
                          </span>
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Geänderte Dateien: </span>
                          {commit.files.map((file, index) => (
                            <span key={index} className="text-blue-600">
                              {file}
                              {index < commit.files.length - 1 ? ", " : ""}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branches" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="h-5 w-5" />
                Branches
              </CardTitle>
              <CardDescription>Verwalten Sie verschiedene Entwicklungszweige</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {branches.map((branch) => (
                  <div key={branch.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <GitBranch className="h-4 w-4" />
                      <div>
                        <div className="font-medium">{branch.name}</div>
                        <div className="text-sm text-muted-foreground">
                          Letzter Commit: {branch.lastCommit} von {branch.author}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getBranchStatusColor(branch.status)}>
                        {branch.status === "active" ? "Aktiv" : branch.status === "merged" ? "Gemergt" : "Entwurf"}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Neuen Branch erstellen
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="changes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Ausstehende Änderungen
              </CardTitle>
              <CardDescription>Nicht commitete Änderungen in Ihrem Arbeitsbereich</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingChanges.length > 0 ? (
                <>
                  <div className="space-y-2">
                    {pendingChanges.map((change, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <div className="flex items-center gap-2">
                          {getCommitTypeIcon(change.type)}
                          <span>{change.file}</span>
                          <Badge variant="outline" className={getFileStatusColor(change.status)}>
                            {change.status === "added"
                              ? "Hinzugefügt"
                              : change.status === "modified"
                                ? "Geändert"
                                : "Gelöscht"}
                          </Badge>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 pt-4 border-t">
                    <div>
                      <label className="text-sm font-medium">Commit-Nachricht:</label>
                      <Input
                        placeholder="Beschreiben Sie Ihre Änderungen..."
                        value={commitMessage}
                        onChange={(e) => setCommitMessage(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button disabled={!commitMessage.trim()}>
                        <GitCommit className="h-4 w-4 mr-2" />
                        Commit erstellen
                      </Button>
                      <Button variant="outline">
                        <Upload className="h-4 w-4 mr-2" />
                        Push
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <GitCommit className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">Keine ausstehenden Änderungen</h3>
                  <p className="text-muted-foreground">
                    Ihr Arbeitsbereich ist sauber. Alle Änderungen wurden committed.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Git-Einstellungen
              </CardTitle>
              <CardDescription>Konfigurieren Sie Ihre Git-Integration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Repository URL:</label>
                    <Input value="https://github.com/feedfusion/recipes.git" className="mt-1" readOnly />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Benutzername:</label>
                    <Input value="B.Ehmer" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">E-Mail:</label>
                    <Input value="b.ehmer@feedfusion.com" className="mt-1" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Auto-Commit:</label>
                    <div className="mt-1">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">Automatische Commits bei Änderungen</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Auto-Push:</label>
                    <div className="mt-1">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">Automatischer Push nach Commit</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Backup-Intervall:</label>
                    <select className="mt-1 border rounded px-2 py-1 w-full">
                      <option>Täglich</option>
                      <option>Wöchentlich</option>
                      <option>Monatlich</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button>Einstellungen speichern</Button>
                <Button variant="outline">Verbindung testen</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Repository-Statistiken</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">127</div>
                  <p className="text-sm text-muted-foreground">Commits</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">4</div>
                  <p className="text-sm text-muted-foreground">Branches</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">23</div>
                  <p className="text-sm text-muted-foreground">Dateien</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">1</div>
                  <p className="text-sm text-muted-foreground">Mitwirkende</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
