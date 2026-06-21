"use client"

import { cn } from "@/lib/utils"
import type { TradingEngineState } from "./types"
import { formatUsd } from "./use-trading-engine"

const MAX_VISIBLE = 2

export function ToastStack({ state }: { state: TradingEngineState }) {
  const visible = state.toasts.slice(-MAX_VISIBLE)

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono">
      <div className="flex flex-col items-center gap-2">
        {visible.map((toast) => {
          const isWin = toast.kind === "win"
          const amountPositive = (toast.amount ?? 0) >= 0
          return (
            <div
              key={toast.id}
              className="animate-in fade-in zoom-in flex items-center gap-2 rounded-lg bg-neutral-900/95 px-3 py-2 text-white shadow-lg duration-300"
            >
              {toast.kind === "streak" ? (
                <span className="text-xs font-bold tracking-wide text-blue-400">{toast.text}</span>
              ) : (
                <>
                  <span className="text-xs font-bold tracking-wide text-white">{toast.text}</span>
                  {isWin && (
                    <span
                      className={cn(
                        "text-xs font-bold tabular-nums",
                        amountPositive ? "text-green-400" : "text-red-400",
                      )}
                    >
                      {formatUsd(toast.amount ?? 0, true)}
                    </span>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
