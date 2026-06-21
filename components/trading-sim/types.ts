// Shared types for the "Degen Mode" trading-bot dashboard simulation.
// ALL data produced by this feature is synthetic / randomly generated on the
// client. Nothing here connects to a real exchange, wallet or broker.

export type PipelineStageId = "scan" | "predict" | "validate" | "size" | "fill" | "settle"

export interface PipelineStageInfo {
  id: PipelineStageId
  label: string
  detail: string
  durationMs: number
  status: "pending" | "active" | "done"
}

export type Direction = "UP" | "DOWN"

export interface CandleData {
  id: string
  time: string
  open: number
  high: number
  low: number
  close: number
  signal?: Direction | null
}

export interface AreaPoint {
  time: string
  value: number
  tag?: "BANGER" | "CHOP" | null
}

export interface BarPoint {
  day: number
  value: number
}

export interface ToastEvent {
  id: string
  kind: "streak" | "win"
  text: string
  amount?: number
  createdAt: number
}

export interface ActiveBet {
  direction: Direction
  entryPriceCents: number
  sizeUsd: number
  pnlUsd: number
  secondsRemaining: number
  windowLabel: string
}

export interface TradingEngineState {
  // header
  clock: string
  wallet: string
  rank: number
  aheadUsd: number

  // headline numbers
  realizedPnl: number
  trades: number
  winRatePct: number
  tradesPerDay: number

  // streak
  winStreak: number
  nextStreakInSec: number

  // pipeline
  pipelineStages: PipelineStageInfo[]
  activeStageIndex: number
  cycleCount: number
  avgCycleSec: number
  lastSettleAmount: number

  // price / charts
  btcPrice: number
  btcChangePct: number
  momentum: number
  cashFlowBars: BarPoint[]
  pnlArea: AreaPoint[]
  candles: CandleData[]

  // monthly summary
  winsApril: number
  lossesApril: number
  netApril: number

  // active bet card
  activeBet: ActiveBet

  // velocity card
  velocityPerHour: number

  // ticker / toasts
  toasts: ToastEvent[]
  bannerWinRatePct: number
  bangerStreakRecord: number
  fedPauseOddsCents: number
}
