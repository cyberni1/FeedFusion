// Einfache Hilfsfunktionen für die Datenbank-Integration
// Diese Datei kann später erweitert werden, wenn die Datenbank-Verbindung steht

export function getCategoryFromType(type: string): string {
  switch (type) {
    case "Einzelfuttermittel":
      return "Rohstoff"
    case "Futtermittelzusatzstoff":
      return "Zusatzstoff"
    case "Einzelfuttermischung":
      return "Mischung"
    case "Premix":
      return "Premix"
    case "Vitamin-Premix":
      return "Vitamin-Premix"
    default:
      return "Sonstiges"
  }
}

// Später können hier Funktionen für die Neon-Datenbank hinzugefügt werden
// Beispiel:
// export async function getIngredientsFromDb() {
//   // Implementierung mit Neon
// }
