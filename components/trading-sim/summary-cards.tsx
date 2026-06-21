"use client"

import { ArrowDown, ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"
import type { TradingEngineState } from "./types"
import { formatCompactUsd, formatCountdown, formatUsd } from "./use-trading-engine"

export function SummaryCards({ state }: { state: TradingEngineState }) {
  const { activeBet } = state
  const isUp = activeBet.direction === "UP"
  const pnlPositive = activeBet.pnlUsd >= 0

  return (
    <div className="grid w-full grid-cols-3 gap-2 font-mono">
      <div className="flex flex-col gap-1 rounded-xl border border-green-200 bg-green-50 p-2 shadow-sm">
        <span className="text-[9px] font-semibold uppercase tracking-wide text-green-700">Wins · April</span>
        <span className="text-xl font-extrabold tabular-nums text-green-600">{state.winsApril}</span>
        <span className="text-[9px] text-neutral-500">
          {state.lossesApril} losses · {formatCompactUsd(state.netApril)} net
        </span>
      </div>

      <div className="flex flex-col gap-1 rounded-xl border border-blue-200 bg-blue-50 p-2 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-semibold uppercase tracking-wide text-blue-700">Bitara · Active Bet</span>
          <span className="text-[10px] font-bold tabular-nums text-amber-600">
            {formatCountdown(activeBet.secondsRemaining)}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {isUp ? (
            <ArrowUp className="h-3.5 w-3.5 text-green-600" />
          ) : (
            <ArrowDown className="h-3.5 w-3.5 text-red-600" />
          )}
          <span className={cn("text-xs font-bold", isUp ? "text-green-600" : "text-red-600")}>
            {activeBet.direction}
          </span>
          <span className="text-xs text-neutral-500">@ {activeBet.entryPriceCents}&cent;</span>
        </div>
        <span className="text-[9px] text-neutral-600">
          {formatUsd(activeBet.sizeUsd)} ·{" "}
          <span className={cn("font-bold", pnlPositive ? "text-green-600" : "text-red-600")}>
            {formatUsd(activeBet.pnlUsd, true)}
          </span>
        </span>
      </div>

      <div className="flex flex-col gap-1 rounded-xl border border-neutral-200 bg-white p-2 shadow-sm">
        <span className="text-[9px] font-semibold uppercase tracking-wide text-neutral-500">Velocity · 1H</span>
        <span className="text-xl font-extrabold tabular-nums text-amber-600">{state.velocityPerHour}</span>
        <span className="text-[9px] text-neutral-500">{state.tradesPerDay}/day trades · live pace</span>
      </div>
    </div>
  )
}
