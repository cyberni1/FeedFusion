"use client"

import { useTradingEngine } from "./use-trading-engine"
import { HeaderBar } from "./header-bar"
import { PnlCounter } from "./pnl-counter"
import { WinStreakRing } from "./win-streak-ring"
import { CashFlowBarChart } from "./cash-flow-bar-chart"
import { PnlAreaChart } from "./pnl-area-chart"
import { CandlestickChart } from "./candlestick-chart"
import { ExecutionPipeline } from "./execution-pipeline"
import { ToastStack } from "./toast-stack"
import { SummaryCards } from "./summary-cards"
import { FooterTicker } from "./footer-ticker"

export function TradingSimDashboard() {
  const state = useTradingEngine()

  return (
    <div className="min-h-screen w-full bg-[#f1ece3] py-6">
      <div className="mx-auto flex w-full max-w-md flex-col gap-3 px-3">
        <HeaderBar state={state} />

        <div className="flex items-stretch gap-3">
          <div className="min-w-0 flex-1">
            <PnlCounter state={state} />
          </div>
          <div className="flex shrink-0 items-center rounded-xl border border-neutral-200 bg-white px-3 py-2 shadow-sm">
            <WinStreakRing state={state} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <CashFlowBarChart state={state} />
          <div className="relative">
            <PnlAreaChart state={state} />
            <ToastStack state={state} />
          </div>
        </div>

        <CandlestickChart state={state} />
        <ExecutionPipeline state={state} />
        <SummaryCards state={state} />
        <FooterTicker state={state} />

        <p className="px-1 pb-2 text-center font-mono text-[10px] leading-snug text-neutral-400">
          Trading-Simulation mit fiktiven, zufällig generierten Daten zu Demo-/Lernzwecken. Kein echtes Geld, keine
          Anlageberatung, keine Verbindung zu Polymarket, Börsen oder Wallets.
        </p>
      </div>
    </div>
  )
}
