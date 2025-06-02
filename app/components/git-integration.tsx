"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  GitBranch,
  GitCommit,
  GitPullRequest,
  Github,
  GitMerge,
  Save,
  RefreshCw,
  Upload,
  Download,
  Settings,
  Plus,
  Clock,
  User,
  FileText,
} from "lucide-react"

interface Commit {
  id: string
  message: string
  author: string
  date: string
  files: number
  additions: number
  deletions: number
}

interface Branch {
  name: string
  isActive: boolean
  lastCommit: string
  lastCommitDate: string
  author: string
  status: "ahead" | "behind" | "synced" | "diverged"
}

export default function GitIntegration() {
  const [repoUrl, setRepoUrl] = useState("https://github.com/ehmer-consulting/feedfusion.git")
  const [repoConnected, setRepoConnected] = useState(true)
  const [commitMessage, setCommitMessage] = useState("")
  const [syncProgress, setSyncProgress] = useState(0)
  const [isSyncing, setIsSyncing] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<string[]>([
    "rezepturen/premium-hundefutter-adult.json",
    "rezepturen/senior-hundefutter-light.json",
    "rohstoffe/huhnerfleischmehl.json",
  ])

  const [commits] = useState<Commit[]>([
    {
      id: "a1b2c3d",
      message: "Neue Rezeptur: Katzenfutter Indoor hinzugefügt",
      author: "Dr. Fischer",
      date: "2024-01-16 14:32",
      files: 2,
      additions: 124,
      deletions: 0,
    },
    {
      id: "e4f5g6h",
      message: "Rohstoff Lachsöl aktualisiert",
      author: "Dr. Müller",
      date: "2024-01-15 09:45",
      files: 1,
      additions: 8,
      deletions: 5,
    },
    {
      id: "i7j8k9l",
      message: "Rezeptur Senior Hundefutter optimiert",
      author: "Dr. Schmidt",
      date: "2024-01-14 16:20",
      files: 3,
      additions: 45,
      deletions: 28,
    },
    {
      id: "m1n2o3p",
      message: "Initiale Datenbank mit Grundrezepturen",
      author: "Dr. Weber",
      date: "2024-01-10 11:15",
      files: 12,
      additions: 1240,
      deletions: 0,
    },
  ])

  const [branches] = useState<Branch[]>([
    {
      name: "main",
      isActive: true,
      lastCommit: "a1b2c3d",
      lastCommitDate: "2024-01-16 14:32",
      author: "Dr. Fischer",
      status: "synced",
    },
    {
      name: "entwicklung/neue-rezepturen",
      isActive: false,
      lastCommit: "q4r5s6t",
      lastCommitDate: "2024-01-16 10:15",
      author: "Dr. Weber",
      status: "ahead",
    },
    {
      name: "optimierung/protein-werte",
      isActive: false,
      lastCommit: "u7v8w9x",
      lastCommitDate: "2024-01-15 15:40",
      author: "Dr. Müller",
      status: "behind",
    },
  ])

  const [changedFiles] = useState([
    {
      path: "rezepturen/welpenfutter-premium.json",
      status: "modified",
      additions: 12,
      deletions: 5,
    },
    {
      path: "rohstoffe/bio-lammfleischmehl.json",
      status: "new",
      additions: 45,
      deletions: 0,
    },
    {
      path: "deklarationen/premium-hundefutter-adult.json",
      status: "modified",
      additions: 3,
      deletions: 2,
    },
  ])

  const handleCommit = () => {
    if (!commitMessage) {
      alert("Bitte geben Sie eine Commit-Nachricht ein")
      return
    }

    setIsSyncing(true)
    setSyncProgress(0)

    // Simulate commit process
    const interval = setInterval(() => {
      setSyncProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsSyncing(false)
          setCommitMessage("")
          alert("Änderungen erfolgreich committet!")
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleSync = () => {
    setIsSyncing(true)
    setSyncProgress(0)

    // Simulate sync process
    const interval = setInterval(() => {
      setSyncProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsSyncing(false)
          alert("Repository erfolgreich synchronisiert!")
          return 100
        }
        return prev + 5
      })
    }, 150)
  }

  const toggleFileSelection = (path: string) => {
    if (selectedFiles.includes(path)) {
      setSelectedFiles(selectedFiles.filter((file) => file !== path))
    } else {
      setSelectedFiles([...selectedFiles, path])
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ahead":
        return <Badge variant="default">Voraus</Badge>
      case "behind":
        return <Badge variant="secondary">Zurück</Badge>
      case "synced":
        return <Badge variant="outline">Synchronisiert</Badge>
      case "diverged":
        return <Badge variant="destructive">Divergiert</Badge>
      default:
        return null
    }
  }

  const getFileStatusBadge = (status: string) => {
    switch (status) {
      case "modified":
        return <Badge variant="secondary">Geändert</Badge>
      case "new":
        return <Badge variant="default">Neu</Badge>
      case "deleted":
        return <Badge variant="destructive">Gelöscht</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Git-Integration</h2>
          <p className="text-muted-foreground">Versionskontrolle und Zusammenarbeit für Ihre Futtermitteldaten</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSync} disabled={isSyncing}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Synchronisieren
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Einstellungen
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Repository Status */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Github className="h-5 w-5" />
              Repository Status
            </CardTitle>
            <CardDescription>{repoConnected ? "Verbunden mit Git-Repository" : "Nicht verbunden"}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <Label htmlFor="repoUrl">Repository URL</Label>
                <Input
                  id="repoUrl"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  disabled={repoConnected}
                />
              </div>
              <div className="pt-6">
                {repoConnected ? (
                  <Button variant="outline" onClick={() => setRepoConnected(false)}>
                    Trennen
                  </Button>
                ) : (
                  <Button onClick={() => setRepoConnected(true)}>Verbinden</Button>
                )}
              </div>
            </div>

            {repoConnected && (
              <>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4" />
                    <span>Aktiver Branch:</span>
                    <Badge variant="outline">main</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <GitCommit className="h-4 w-4" />
                    <span>Letzter Commit:</span>
                    <span className="text-sm font-mono">a1b2c3d</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>Autor:</span>
                    <span>Dr. Fischer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Datum:</span>
                    <span>16.01.2024 14:32</span>
                  </div>
                </div>

                {isSyncing && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{syncProgress < 100 ? "Synchronisiere..." : "Synchronisiert"}</span>
                      <span>{syncProgress}%</span>
                    </div>
                    <Progress value={syncProgress} className="w-full" />
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Branches</CardTitle>
            <CardDescription>Aktive Entwicklungszweige</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {branches.map((branch) => (
              <div key={branch.name} className={`p-3 border rounded-lg ${branch.isActive ? "bg-muted/50" : ""}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4" />
                    <span className="font-medium">{branch.name}</span>
                    {branch.isActive && <Badge variant="secondary">Aktiv</Badge>}
                  </div>
                  {getStatusBadge(branch.status)}
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Letzter Commit: {branch.lastCommitDate} von {branch.author}
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Neuer Branch
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="changes" className="space-y-6">
        <TabsList>
          <TabsTrigger value="changes">Änderungen</TabsTrigger>
          <TabsTrigger value="history">Verlauf</TabsTrigger>
          <TabsTrigger value="sync">Synchronisation</TabsTrigger>
        </TabsList>

        <TabsContent value="changes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Ungespeicherte Änderungen</span>
                <Badge variant="secondary">{changedFiles.length} Dateien</Badge>
              </CardTitle>
              <CardDescription>Änderungen seit dem letzten Commit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {changedFiles.map((file) => (
                  <div key={file.path} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedFiles.includes(file.path)}
                        onChange={() => toggleFileSelection(file.path)}
                        className="h-4 w-4"
                      />
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="font-mono text-sm">{file.path}</span>
                      {getFileStatusBadge(file.status)}
                    </div>
                    <div className="text-sm">
                      <span className="text-green-600">+{file.additions}</span>
                      <span className="mx-1">/</span>
                      <span className="text-red-600">-{file.deletions}</span>
                    </div>
                  </div>
                ))}

                {changedFiles.length === 0 && (
                  <div className="text-center py-6 text-muted-foreground">
                    Keine ungespeicherten Änderungen vorhanden
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <div className="w-full">
                <Label htmlFor="commitMessage">Commit-Nachricht</Label>
                <Input
                  id="commitMessage"
                  placeholder="Beschreiben Sie Ihre Änderungen..."
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                />
              </div>
              <div className="flex gap-2 self-end">
                <Button variant="outline">Verwerfen</Button>
                <Button onClick={handleCommit} disabled={!commitMessage || selectedFiles.length === 0}>
                  <Save className="h-4 w-4 mr-2" />
                  Commit
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Commit-Verlauf</CardTitle>
              <CardDescription>Historie aller Änderungen</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Commit</TableHead>
                      <TableHead>Nachricht</TableHead>
                      <TableHead>Autor</TableHead>
                      <TableHead>Datum</TableHead>
                      <TableHead>Dateien</TableHead>
                      <TableHead>Änderungen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {commits.map((commit) => (
                      <TableRow key={commit.id}>
                        <TableCell className="font-mono">{commit.id}</TableCell>
                        <TableCell>{commit.message}</TableCell>
                        <TableCell>{commit.author}</TableCell>
                        <TableCell>{commit.date}</TableCell>
                        <TableCell>{commit.files}</TableCell>
                        <TableCell>
                          <span className="text-green-600">+{commit.additions}</span>
                          <span className="mx-1">/</span>
                          <span className="text-red-600">-{commit.deletions}</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sync" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Push
                </CardTitle>
                <CardDescription>Änderungen zum Remote-Repository hochladen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4" />
                  <span>Branch:</span>
                  <Badge variant="outline">main</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <GitCommit className="h-4 w-4" />
                  <span>Lokale Commits:</span>
                  <Badge variant="secondary">2 voraus</Badge>
                </div>
                <Button className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Push
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Pull
                </CardTitle>
                <CardDescription>Änderungen vom Remote-Repository herunterladen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4" />
                  <span>Branch:</span>
                  <Badge variant="outline">main</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <GitCommit className="h-4 w-4" />
                  <span>Remote Commits:</span>
                  <Badge variant="default">0 neu</Badge>
                </div>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Pull
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitPullRequest className="h-5 w-5" />
                Pull Requests
              </CardTitle>
              <CardDescription>Offene Änderungsanfragen</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GitPullRequest className="h-4 w-4" />
                      <span className="font-medium">Neue Rezeptur: Katzenfutter Sensitiv</span>
                      <Badge variant="outline">#12</Badge>
                    </div>
                    <Badge variant="secondary">Offen</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    Erstellt am 16.01.2024 von Dr. Weber • 2 Commits • 3 geänderte Dateien
                  </div>
                </div>

                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GitMerge className="h-4 w-4" />
                      <span className="font-medium">Optimierung der Protein-Werte</span>
                      <Badge variant="outline">#11</Badge>
                    </div>
                    <Badge variant="default">Zusammengeführt</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    Zusammengeführt am 15.01.2024 von Dr. Müller • 5 Commits • 8 geänderte Dateien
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
