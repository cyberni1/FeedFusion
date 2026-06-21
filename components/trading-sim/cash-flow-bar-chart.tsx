"use client"

import type { TradingEngineState } from "./types"
import { formatUsd } from "./use-trading-engine"

export function CashFlowBarChart({ state }: { state: TradingEngineState }) {
  const bars = state.cashFlowBars
  const maxAbs = Math.max(1, ...bars.map((b) => Math.abs(b.value)))
  const isUp = state.btcChangePct >= 0

  return (
    <div className="w-full rounded-xl border border-neutral-200 bg-white p-4 font-mono shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wide text-neutral-700">Cash Flow</span>
        <span className="text-[10px] text-neutral-400">April · Win Stack</span>
      </div>

      <div className="mt-3 flex h-[150px] items-end gap-[3px]">
        {bars.map((bar) => {
          const heightPct = Math.max(4, (Math.abs(bar.value) / maxAbs) * 100)
          const positive = bar.value >= 0
          return (
            <div key={bar.day} className="flex h-full flex-1 flex-col justify-end" title={formatUsd(bar.value, true)}>
              <div
                className={positive ? "w-full rounded-sm bg-green-600" : "w-full rounded-sm bg-red-600"}
                style={{ height: `${heightPct}%` }}
              />
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-2 text-[10px] text-neutral-500">
        <div className="flex items-center gap-1.5">
          <span>🟠 BTC · 1H</span>
          <span className="text-neutral-300">·</span>
          <span>Live Spot Feed</span>
        </div>
        <div className="flex items-center gap-1 font-semibold tabular-nums">
          <span className="text-black">{formatUsd(state.btcPrice)}</span>
          <span className={isUp ? "flex items-center text-green-600" : "flex items-center text-red-600"}>
            {isUp ? "▲" : "▼"} {Math.abs(state.btcChangePct)}%
          </span>
        </div>
      </div>

      <div className="mt-1 text-[10px] text-neutral-400">
        {state.trades.toLocaleString()} trades · 25 days · {state.winRatePct}% win rate
      </div>
    </div>
  )
}
