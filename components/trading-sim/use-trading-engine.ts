"use client"

import { useEffect, useRef, useState } from "react"
import type {
  ActiveBet,
  AreaPoint,
  BarPoint,
  CandleData,
  Direction,
  PipelineStageId,
  PipelineStageInfo,
  ToastEvent,
  TradingEngineState,
} from "./types"

// ---------------------------------------------------------------------------
// Pure simulation engine. Every number produced here is randomly generated
// on the client to *visually* resemble a live auto-trading dashboard. It is
// not connected to any market data, broker or wallet.
// ---------------------------------------------------------------------------

const STAGE_DEFS: { id: PipelineStageId; label: string; detail: string; min: number; max: number }[] = [
  { id: "scan", label: "Scan", detail: "BTC live feed", min: 130, max: 210 },
  { id: "predict", label: "Predict", detail: "AI direction model", min: 180, max: 270 },
  { id: "validate", label: "Validate", detail: "edge confidence", min: 60, max: 110 },
  { id: "size", label: "Size", detail: "kelly capital", min: 40, max: 75 },
  { id: "fill", label: "Fill", detail: "min slip", min: 320, max: 430 },
  { id: "settle", label: "Settle", detail: "resolve USDC", min: 560, max: 690 },
]

const HISTORY_LEN = 36
const CANDLE_LEN = 26
const BAR_DAYS = 25
const WIN_PROB = 0.84
const TOAST_TTL_MS = 2600

function rand(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function randInt(min: number, max: number) {
  return Math.floor(rand(min, max + 1))
}

function fmtClock(d: Date) {
  return d.toUTCString().slice(17, 25)
}

function fmtWindowLabel(d: Date) {
  const start = new Date(d)
  start.setSeconds(0, 0)
  start.setMinutes(Math.floor(start.getMinutes() / 5) * 5)
  const end = new Date(start.getTime() + 5 * 60 * 1000)
  const fmt = (t: Date) =>
    t.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).replace(" ", "")
  return `${fmt(start)}-${fmt(end)} ET`
}

function freshStages(): PipelineStageInfo[] {
  return STAGE_DEFS.map((s) => ({
    id: s.id,
    label: s.label,
    detail: s.detail,
    durationMs: Math.round(rand(s.min, s.max)),
    status: "pending",
  }))
}

function seedBars(): BarPoint[] {
  return Array.from({ length: BAR_DAYS }, (_, i) => ({
    day: i + 1,
    value: Math.random() < 0.14 ? -rand(400, 4200) : rand(800, 9800),
  }))
}

function seedArea(basePrice: number): AreaPoint[] {
  const now = Date.now()
  let v = 540000
  return Array.from({ length: HISTORY_LEN }, (_, i) => {
    v += rand(-1800, 4200)
    return {
      time: new Date(now - (HISTORY_LEN - i) * 60_000).toISOString(),
      value: Math.round(v),
      tag: null,
    }
  })
}

function seedCandles(basePrice: number): CandleData[] {
  let price = basePrice - rand(400, 900)
  const now = Date.now()
  return Array.from({ length: CANDLE_LEN }, (_, i) => {
    const open = price
    const close = open + rand(-90, 110)
    const high = Math.max(open, close) + rand(0, 40)
    const low = Math.min(open, close) - rand(0, 40)
    price = close
    return {
      id: `seed-${i}`,
      time: new Date(now - (CANDLE_LEN - i) * 5 * 60_000).toISOString(),
      open,
      high,
      low,
      close,
      signal: Math.random() < 0.3 ? (close >= open ? "UP" : "DOWN") : null,
    }
  })
}

function initialState(): TradingEngineState {
  const now = new Date()
  const basePrice = 76500
  return {
    clock: fmtClock(now),
    wallet: "0x6e1d5d40⋯2d0f",
    rank: 1,
    aheadUsd: 141_000,

    realizedPnl: 593_819,
    trades: 1099,
    winRatePct: 85,
    tradesPerDay: 43.9,

    winStreak: 47,
    nextStreakInSec: 5,

    pipelineStages: freshStages(),
    activeStageIndex: 0,
    cycleCount: 1103,
    avgCycleSec: 1.59,
    lastSettleAmount: 7458,

    btcPrice: basePrice,
    btcChangePct: 1.0,
    momentum: 75,
    cashFlowBars: seedBars(),
    pnlArea: seedArea(basePrice),
    candles: seedCandles(basePrice),

    winsApril: 938,
    lossesApril: 166,
    netApril: 880_000,

    activeBet: {
      direction: "UP",
      entryPriceCents: 78,
      sizeUsd: 8400,
      pnlUsd: 2375,
      secondsRemaining: 243,
      windowLabel: fmtWindowLabel(now),
    },

    velocityPerHour: 2.19,

    toasts: [],
    bannerWinRatePct: 83,
    bangerStreakRecord: 47,
    fedPauseOddsCents: 78,
  }
}

export function useTradingEngine() {
  const [state, setState] = useState<TradingEngineState>(initialState)
  const cancelledRef = useRef(false)
  const settleSeqRef = useRef(0)

  // Pipeline loop: chains through the 6 stages with randomized per-stage
  // timing, then "settles" a synthetic trade and loops forever.
  useEffect(() => {
    cancelledRef.current = false
    let timeoutId: ReturnType<typeof setTimeout>

    const runStage = (stageIndex: number, stages: PipelineStageInfo[]) => {
      if (cancelledRef.current) return
      setState((prev) => ({
        ...prev,
        activeStageIndex: stageIndex,
        pipelineStages: stages.map((s, i) => ({
          ...s,
          status: i < stageIndex ? "done" : i === stageIndex ? "active" : "pending",
        })),
      }))

      timeoutId = setTimeout(() => {
        if (cancelledRef.current) return
        const completed = stages.map((s, i) => (i === stageIndex ? { ...s, status: "done" as const } : s))
        if (stageIndex < stages.length - 1) {
          runStage(stageIndex + 1, completed)
        } else {
          settleCycle(completed)
        }
      }, stages[stageIndex].durationMs)
    }

    const settleCycle = (completedStages: PipelineStageInfo[]) => {
      const isWin = Math.random() < WIN_PROB
      const direction: Direction = Math.random() < 0.5 ? "UP" : "DOWN"
      const amount = isWin ? rand(600, 18_400) : -rand(300, 4200)
      settleSeqRef.current += 1
      const seq = settleSeqRef.current

      setState((prev) => {
        const nowIso = new Date().toISOString()
        const newStreak = isWin ? prev.winStreak + 1 : 0
        const newPnl = prev.realizedPnl + amount
        const newArea: AreaPoint[] = [
          ...prev.pnlArea.slice(1),
          {
            time: nowIso,
            value: Math.round(newPnl),
            tag: amount > 12_000 ? "BANGER" : amount < -2500 ? "CHOP" : null,
          },
        ]
        const bars = [...prev.cashFlowBars]
        bars[bars.length - 1] = {
          ...bars[bars.length - 1],
          value: bars[bars.length - 1].value + amount,
        }

        const toasts: ToastEvent[] = [...prev.toasts]
        if (isWin) {
          toasts.push({
            id: `streak-${seq}`,
            kind: "streak",
            text: `STREAK +1`,
            createdAt: Date.now(),
          })
        }
        toasts.push({
          id: `win-${seq}`,
          kind: "win",
          text: isWin ? "FILLED" : "STOPPED",
          amount: Math.round(amount),
          createdAt: Date.now(),
        })

        return {
          ...prev,
          pipelineStages: completedStages,
          realizedPnl: newPnl,
          trades: prev.trades + 1,
          winsApril: prev.winsApril + (isWin ? 1 : 0),
          lossesApril: prev.lossesApril + (isWin ? 0 : 1),
          netApril: prev.netApril + amount,
          winStreak: newStreak,
          nextStreakInSec: 5,
          cycleCount: prev.cycleCount + 1,
          avgCycleSec: Math.round(((prev.avgCycleSec + completedStages.reduce((a, s) => a + s.durationMs, 0) / 1000) / 2) * 100) / 100,
          lastSettleAmount: Math.round(amount),
          pnlArea: newArea,
          cashFlowBars: bars,
          winRatePct: Math.round((prev.winsApril + (isWin ? 1 : 0)) / (prev.winsApril + prev.lossesApril + 1) * 1000) / 10,
          momentum: Math.min(99, Math.max(1, prev.momentum + (isWin ? rand(0, 4) : -rand(0, 6)))),
          toasts,
          activeBet: {
            ...prev.activeBet,
            direction,
            pnlUsd: prev.activeBet.pnlUsd + amount * 0.3,
          },
        }
      })

      timeoutId = setTimeout(() => {
        if (cancelledRef.current) return
        runStage(0, freshStages())
      }, 120)
    }

    runStage(0, freshStages())
    return () => {
      cancelledRef.current = true
      clearTimeout(timeoutId)
    }
  }, [])

  // Fast tick: clock, BTC price drift, countdown, candle building, toast pruning.
  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => {
        const now = new Date()
        const newPrice = Math.max(1000, prev.btcPrice + rand(-35, 35))
        const dayOpenPrice = prev.candles[0]?.open ?? newPrice
        const changePct = ((newPrice - dayOpenPrice) / dayOpenPrice) * 100

        let secondsRemaining = prev.activeBet.secondsRemaining - 1
        let candles = prev.candles
        let windowLabel = prev.activeBet.windowLabel
        if (secondsRemaining <= 0) {
          secondsRemaining = 300
          windowLabel = fmtWindowLabel(now)
          const last = candles[candles.length - 1]
          const open = last ? last.close : newPrice
          candles = [
            ...candles.slice(1),
            {
              id: `c-${now.getTime()}`,
              time: now.toISOString(),
              open,
              high: open + rand(10, 60),
              low: open - rand(10, 60),
              close: newPrice,
              signal: Math.random() < 0.4 ? (newPrice >= open ? "UP" : "DOWN") : null,
            },
          ]
        } else {
          const last = candles[candles.length - 1]
          if (last) {
            candles = [
              ...candles.slice(0, -1),
              {
                ...last,
                close: newPrice,
                high: Math.max(last.high, newPrice),
                low: Math.min(last.low, newPrice),
              },
            ]
          }
        }

        const nextStreakInSec = Math.max(0, prev.nextStreakInSec - 1)
        const toasts = prev.toasts.filter((t) => Date.now() - t.createdAt < TOAST_TTL_MS)

        return {
          ...prev,
          clock: fmtClock(now),
          btcPrice: newPrice,
          btcChangePct: Math.round(changePct * 100) / 100,
          candles,
          activeBet: { ...prev.activeBet, secondsRemaining, windowLabel },
          nextStreakInSec,
          toasts,
          tradesPerDay: Math.round((prev.trades / 25) * 10) / 10,
          velocityPerHour: Math.round((prev.tradesPerDay / 24) * 100) / 100,
          aheadUsd: prev.aheadUsd + rand(-50, 120),
        }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return state
}

export function formatUsd(value: number, withSign = false): string {
  const sign = value >= 0 ? (withSign ? "+" : "") : "-"
  const abs = Math.abs(Math.round(value))
  return `${sign}$${abs.toLocaleString("en-US")}`
}

export function formatCompactUsd(value: number): string {
  const abs = Math.abs(value)
  const sign = value < 0 ? "-" : ""
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`
  return `${sign}$${abs.toFixed(0)}`
}

export function formatCountdown(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${m}m ${s.toString().padStart(2, "0")}s`
}
