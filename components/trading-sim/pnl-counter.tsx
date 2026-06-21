"use client"

import { useEffect, useRef, useState } from "react"
import type { TradingEngineState } from "./types"
import { formatCompactUsd, formatUsd } from "./use-trading-engine"

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]

export function PnlCounter({ state }: { state: TradingEngineState }) {
  const [pulse, setPulse] = useState(false)
  const prevPnlRef = useRef(state.realizedPnl)

  useEffect(() => {
    if (state.realizedPnl === prevPnlRef.current) return
    prevPnlRef.current = state.realizedPnl
    setPulse(true)
    const id = setTimeout(() => setPulse(false), 220)
    return () => clearTimeout(id)
  }, [state.realizedPnl])

  const now = new Date()
  const monthYear = `${MONTHS[now.getMonth()]} ${now.getFullYear()}`
  const pnlDigits = formatUsd(state.realizedPnl).replace("$", "")
  const ratePerSec = formatCompactUsd(Math.abs(state.lastSettleAmount) / 60)

  return (
    <div className="w-full rounded-xl border border-neutral-200 bg-white p-4 font-mono shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wide text-neutral-500">
          Realized P&amp;L
        </span>
        <span className="flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-600">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          LIVE · 25 DAYS
        </span>
      </div>

      <div
        className={cnTransition(pulse)}
        aria-live="polite"
      >
        ${pnlDigits}
      </div>

      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-neutral-500">
        <span className="font-semibold text-amber-600">+{state.trades.toLocaleString()} trades</span>
        <span className="text-neutral-300">·</span>
        <span>APR</span>
        <span className="text-neutral-300">·</span>
        <span className="font-semibold text-green-600">{state.winRatePct}% win</span>
        <span className="text-neutral-300">·</span>
        <span>{state.tradesPerDay}/day</span>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-neutral-100 pt-2 text-[10px] text-neutral-400">
        <div className="flex flex-wrap items-center gap-1.5">
          <span>WALLET {state.wallet}</span>
          <span className="text-neutral-300">·</span>
          <span>BTC 5-MIN MARKETS</span>
          <span className="text-neutral-300">·</span>
          <span>{monthYear}</span>
        </div>
        <span className="font-semibold text-green-600">+{ratePerSec}/sec live*</span>
      </div>
    </div>
  )
}

function cnTransition(pulse: boolean) {
  return [
    "mt-1 font-extrabold tabular-nums tracking-tight text-green-600 transition-transform duration-200",
    "text-5xl sm:text-6xl",
    pulse ? "scale-[1.03]" : "scale-100",
  ].join(" ")
}
