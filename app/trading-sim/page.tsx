import type { Metadata } from "next"
import { TradingSimLoader } from "@/components/trading-sim/trading-sim-loader"

export const metadata: Metadata = {
  title: "Trading-Simulation | FeedFusion",
  description: "Simuliertes Live-Dashboard eines Auto-Trading-Bots mit fiktiven, zufällig generierten Daten.",
}

export default function TradingSimPage() {
  return <TradingSimLoader />
}
