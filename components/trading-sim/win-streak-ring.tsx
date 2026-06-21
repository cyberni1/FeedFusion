"use client"

import type { TradingEngineState } from "./types"

const SIZE = 100
const STROKE = 8
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const MAX_SECONDS = 5

export function WinStreakRing({ state }: { state: TradingEngineState }) {
  const progress = Math.min(1, Math.max(0, state.nextStreakInSec / MAX_SECONDS))
  const dashOffset = CIRCUMFERENCE * (1 - progress)

  return (
    <div className="flex flex-col items-center font-mono">
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} className="-rotate-90">
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={STROKE}
            className="text-blue-100"
          />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            className="text-blue-500 transition-[stroke-dashoffset] duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-extrabold tabular-nums text-blue-600">{state.winStreak}</span>
        </div>
      </div>
      <div className="mt-1 flex flex-col items-center gap-0.5 text-center">
        <span className="text-[10px] font-bold uppercase tracking-wide text-blue-500">Win Streak</span>
        <span className="text-[10px] text-blue-400">Next in {state.nextStreakInSec}s</span>
      </div>
    </div>
  )
}
