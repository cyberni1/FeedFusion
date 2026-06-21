"use client"

import { Star } from "lucide-react"
import type { TradingEngineState } from "./types"
import { formatCompactUsd } from "./use-trading-engine"

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]

export function HeaderBar({ state }: { state: TradingEngineState }) {
  const now = new Date()
  const year = now.getFullYear()
  const dateLabel = `${MONTHS[now.getMonth()]} · ${now.getDate()} · UTC`

  return (
    <div className="flex w-full flex-wrap items-start justify-between gap-2 font-mono">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-neutral-700">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
          </span>
          <span>POLYMARKET</span>
          <span className="text-neutral-400">·</span>
          <span>LIVE</span>
          <span className="text-neutral-400">·</span>
          <span>{year}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-neutral-500">
          <span>{state.wallet}</span>
          <span className="text-neutral-300">·</span>
          <span className="rounded-md border border-blue-300 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600">
            DEGEN MODE
          </span>
          <span className="text-neutral-300">·</span>
          <span>6-Cycle Pipeline</span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-1">
        <div className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-black shadow-sm">
          <Star className="h-3 w-3 fill-black text-black" />
          <span>
            #{state.rank} · 24H WHALE
          </span>
        </div>
        <span className="text-[11px] font-semibold text-green-600">
          +{formatCompactUsd(state.aheadUsd)} AHEAD
        </span>
      </div>

      <div className="flex flex-col items-end gap-0.5">
        <span className="text-base font-bold tabular-nums text-black">{state.clock}</span>
        <span className="text-[10px] text-neutral-400">{dateLabel}</span>
      </div>
    </div>
  )
}
