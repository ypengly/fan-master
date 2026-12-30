export type Speed = 1 | 2 | 3

export interface FanState {
  power: boolean
  speed: Speed
  oscillating: boolean
  muted: boolean
  /** Stand height offset in scene units */
  height: number
}

/** Mutable per-frame values. Kept outside React state so spinning never re-renders the UI. */
export interface FanSim {
  rpm: number
  angle: number
  yaw: number
  yawPhase: number
}
