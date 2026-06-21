"use client"

import { cn } from "@/lib/utils"
import type { TradingEngineState } from "./types"
import { formatUsd } from "./use-trading-engine"

export function ExecutionPipeline({ state }: { state: TradingEngineState }) {
  const settleStage = state.pipelineStages[5]
  const settleDone = settleStage?.status === "done"
  const settlePositive = state.lastSettleAmount >= 0

  return (
    <div className="flex w-full flex-col gap-2 font-mono">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wide text-red-600">LIVE</span>
          <span className="text-[11px] font-bold text-black">6-Cycle Execution Pipeline</span>
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-[10px] text-neutral-500">
            cycle #{state.cycleCount} · avg {state.avgCycleSec}s
          </span>
          <span
            className={cn(
              "text-[11px] font-bold tabular-nums",
              state.realizedPnl >= 0 ? "text-green-600" : "text-red-600",
            )}
          >
            {formatUsd(state.realizedPnl, true)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {state.pipelineStages.map((stage, i) => {
          const isLastSettled = i === 5 && settleDone
          return (
            <div
              key={stage.id}
              className={cn(
                "flex flex-col gap-0.5 rounded-xl border p-2 shadow-sm",
                stage.status === "done" && "border-green-300 bg-green-50",
                stage.status === "active" && "animate-pulse border-blue-300 bg-blue-50",
                stage.status === "pending" && "border-neutral-200 bg-white",
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold",
                    stage.status === "done" && "bg-green-600 text-white",
                    stage.status === "active" && "bg-blue-600 text-white",
                    stage.status === "pending" && "bg-neutral-200 text-neutral-500",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[9px] text-neutral-400">{stage.durationMs}ms</span>
              </div>
              <span className="text-[11px] font-bold text-black">{stage.label}</span>
              <span className="truncate text-[9px] text-neutral-500">{stage.detail}</span>
              {isLastSettled && (
                <div className="mt-0.5 flex flex-col gap-0">
                  <span className="text-[8px] font-semibold uppercase tracking-wide text-neutral-400">
                    Last Settle
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-bold tabular-nums",
                      settlePositive ? "text-green-600" : "text-red-600",
                    )}
                  >
                    {formatUsd(state.lastSettleAmount, true)}
                  </span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
