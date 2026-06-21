"use client"

import { cn } from "@/lib/utils"
import type { TradingEngineState } from "./types"

export function FooterTicker({ state }: { state: TradingEngineState }) {
  const upSeconds = state.activeBet.secondsRemaining % 60
  const downSeconds = (state.activeBet.secondsRemaining + 30) % 60

  const items: { text: string; className?: string }[] = [
    { text: `${state.velocityPerHour}/HR` },
    { text: `WIN RATE ${state.bannerWinRatePct}%` },
    { text: `BANGER #${state.bangerStreakRecord}` },
    { text: `BTC ▲ UP 5M ${upSeconds}s`, className: "text-green-600" },
    { text: `BTC ▼ DOWN 5M ${downSeconds}s`, className: "text-red-600" },
    { text: `FED MAY PAUSE ${state.fedPauseOddsCents}¢`, className: "text-neutral-500" },
  ]

  return (
    <div className="w-full rounded-lg border border-neutral-200 bg-white px-2 py-1.5 font-mono shadow-sm">
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[10px] font-semibold text-neutral-700">
        {items.map((item, i) => (
          <span key={item.text} className="flex items-center gap-1.5">
            <span className={cn(item.className)}>{item.text}</span>
            {i < items.length - 1 && <span className="text-neutral-300">&middot;</span>}
          </span>
        ))}
      </div>
    </div>
  )
}
