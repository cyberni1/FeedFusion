"use client"
import { useRouter } from "next/navigation"

export default function Dashboard() {
  const router = useRouter()

  // Beispiel für Umleitung
  const redirectToHome = () => {
    router.push("/")
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p>Diese Seite ist unter /dashboard erreichbar</p>
      <button onClick={redirectToHome} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">
        Zurück zur Startseite
      </button>
    </div>
  )
}
