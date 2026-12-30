import { useCallback, useState } from 'react'
import type { FanState, Speed } from '../types/fan'

const initial: FanState = { power: false, speed: 1, oscillating: false, muted: true, height: 0 }

export function useFanController() {
  const [state, setState] = useState<FanState>(initial)

  // The speed is kept while off, so the fan restarts where you left it (Level 1 the first time).
  const togglePower = useCallback(() => setState((s) => ({ ...s, power: !s.power })), [])
  const setSpeed = useCallback((speed: Speed) => setState((s) => (s.power ? { ...s, speed } : s)), [])
  const toggleOscillation = useCallback(() => setState((s) => ({ ...s, oscillating: !s.oscillating })), [])
  const toggleMuted = useCallback(() => setState((s) => ({ ...s, muted: !s.muted })), [])
  const setHeight = useCallback((height: number) => setState((s) => ({ ...s, height })), [])

  return { state, togglePower, setSpeed, toggleOscillation, toggleMuted, setHeight }
}

export type FanController = ReturnType<typeof useFanController>
