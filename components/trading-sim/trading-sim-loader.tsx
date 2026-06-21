"use client"

import dynamic from "next/dynamic"

const TradingSimDashboard = dynamic(
  () => import("./trading-sim-dashboard").then((mod) => mod.TradingSimDashboard),
  { ssr: false },
)

export function TradingSimLoader() {
  return <TradingSimDashboard />
}
