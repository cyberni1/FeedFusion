import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const DatabaseStammdatenManager = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Stammdatenverwaltung (Upstash Redis)</CardTitle>
        <CardDescription>Rohstoffe mit Upstash Redis verwalten</CardDescription>
      </CardHeader>
      <CardContent>
        <CardDescription>Live-Daten aus Upstash Redis</CardDescription>
      </CardContent>
    </Card>
  )
}

export default DatabaseStammdatenManager
