"use client"

import { Area, AreaChart, ResponsiveContainer, YAxis } from "recharts"
import type { AreaPoint, TradingEngineState } from "./types"
import { formatCompactUsd } from "./use-trading-engine"

interface ChartDatum extends AreaPoint {
  index: number
}

function TaggedDot(props: { cx?: number; cy?: number; payload?: ChartDatum }) {
  const { cx, cy, payload } = props
  if (cx === undefined || cy === undefined || !payload?.tag) return null
  const isBanger = payload.tag === "BANGER"
  const dy = isBanger ? -10 : 16
  return (
    <g>
      <circle cx={cx} cy={cy} r={3} fill="#d97706" stroke="#fff" strokeWidth={1} />
      <text
        x={cx}
        y={cy + dy}
        textAnchor="middle"
        fontSize={9}
        fontWeight={700}
        fontFamily="monospace"
        fill="#d97706"
      >
        {payload.tag}
      </text>
    </g>
  )
}

export function PnlAreaChart({ state }: { state: TradingEngineState }) {
  const data: ChartDatum[] = state.pnlArea.map((p, index) => ({ ...p, index }))
  const values = state.pnlArea.map((p) => p.value)
  const max = Math.max(...values)
  const last = values[values.length - 1] ?? 0

  return (
    <div className="w-full rounded-xl border border-neutral-200 bg-white p-4 font-mono shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wide text-neutral-700">24h PnL · Live</span>
        <span className="text-[10px] tabular-nums text-neutral-500">
          peak {formatCompactUsd(max)} · now <span className="font-semibold text-green-600">{formatCompactUsd(last)}</span>
        </span>
      </div>

      <div className="mt-2 h-[180px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 14, right: 8, bottom: 14, left: 8 }}>
            <defs>
              <linearGradient id="pnlFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16a34a" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
              </linearGradient>
            </defs>
            <YAxis domain={["dataMin - 5000", "dataMax + 5000"]} hide />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#16a34a"
              strokeWidth={2}
              fill="url(#pnlFill)"
              dot={<TaggedDot />}
              activeDot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
