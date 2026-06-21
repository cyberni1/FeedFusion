"use client"

import type { TradingEngineState } from "./types"
import { formatUsd } from "./use-trading-engine"

const VIEW_W = 520
const VIEW_H = 180
const PAD_X = 8
const PAD_TOP = 22
const PAD_BOTTOM = 14

export function CandlestickChart({ state }: { state: TradingEngineState }) {
  const candles = state.candles
  const isUp = state.btcChangePct >= 0

  const lows = candles.map((c) => c.low)
  const highs = candles.map((c) => c.high)
  const minLow = Math.min(...lows)
  const maxHigh = Math.max(...highs)
  const range = Math.max(1, maxHigh - minLow)
  const rangePad = range * 0.08
  const yMin = minLow - rangePad
  const yMax = maxHigh + rangePad

  const plotH = VIEW_H - PAD_TOP - PAD_BOTTOM
  const plotW = VIEW_W - PAD_X * 2
  const slot = plotW / candles.length
  const bodyW = Math.max(2, slot * 0.55)

  const yScale = (price: number) => PAD_TOP + (1 - (price - yMin) / (yMax - yMin)) * plotH
  const xCenter = (i: number) => PAD_X + slot * i + slot / 2

  return (
    <div className="w-full rounded-xl border border-neutral-200 bg-white p-4 font-mono shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wide text-amber-600">
          Momentum <span className="text-black">▲ {Math.round(state.momentum)}</span>
        </span>
        <div className="flex items-center gap-1 text-[11px] font-semibold tabular-nums">
          <span className="text-black">{formatUsd(state.btcPrice)}</span>
          <span className={isUp ? "text-green-600" : "text-red-600"}>
            {isUp ? "▲" : "▼"} {Math.abs(state.btcChangePct)}%
          </span>
        </div>
      </div>

      <div className="mt-2 w-full">
        <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} width="100%" height={180} preserveAspectRatio="none">
          {candles.map((c, i) => {
            const cx = xCenter(i)
            const yHigh = yScale(c.high)
            const yLow = yScale(c.low)
            const yOpen = yScale(c.open)
            const yClose = yScale(c.close)
            const isGreen = c.close >= c.open
            const bodyTop = Math.min(yOpen, yClose)
            const bodyHeight = Math.max(1.5, Math.abs(yClose - yOpen))
            const color = isGreen ? "#16a34a" : "#dc2626"

            return (
              <g key={c.id}>
                <line x1={cx} x2={cx} y1={yHigh} y2={yLow} stroke={color} strokeWidth={1} />
                <rect
                  x={cx - bodyW / 2}
                  y={bodyTop}
                  width={bodyW}
                  height={bodyHeight}
                  fill={color}
                  rx={0.5}
                />
                {c.signal === "UP" && (
                  <polygon
                    points={`${cx - 4},${yHigh - 6} ${cx + 4},${yHigh - 6} ${cx},${yHigh - 14}`}
                    fill="#2563eb"
                  />
                )}
                {c.signal === "DOWN" && (
                  <polygon
                    points={`${cx - 4},${yLow + 6} ${cx + 4},${yLow + 6} ${cx},${yLow + 14}`}
                    fill="#2563eb"
                  />
                )}
              </g>
            )
          })}
        </svg>
      </div>

      <div className="mt-2 border-t border-neutral-100 pt-2 text-[10px] text-neutral-500">
        {state.activeBet.windowLabel}
      </div>
    </div>
  )
}
