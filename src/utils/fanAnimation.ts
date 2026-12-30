import type { Speed } from '../types/fan'

export const BLADE_COUNT = 5
export const BLADE_SPACING = (Math.PI * 2) / BLADE_COUNT

export const SPEEDS: Record<Speed, { rpm: number; name: string; note: string; color: string }> = {
  1: { rpm: 180, name: 'Low', note: 'Quiet mode', color: '#5eead4' },
  2: { rpm: 650, name: 'Medium', note: 'Fresh breeze', color: '#22d3ee' },
  3: { rpm: 1200, name: 'High', note: 'Turbo airflow', color: '#60a5fa' },
}

export const MAX_RPM = SPEEDS[3].rpm
export const OSCILLATION_ANGLE = Math.PI / 4
export const OSCILLATION_RATE = 0.75

/** Frame-rate independent easing toward a target. `tau` is the time constant in seconds. */
export const approach = (value: number, target: number, tau: number, dt: number) =>
  value + (target - value) * (1 - Math.exp(-dt / tau))

/**
 * On-screen blade speed in revolutions per second.
 * Drawing 1200 RPM literally moves the blades 120 degrees per frame at 60 fps, which makes a
 * 5-blade rotor look frozen or backwards. These values stay below that aliasing limit.
 */
export function visualRps(rpm: number): number {
  const points = [[0, 0], [180, 1.1], [650, 2.6], [1200, 4.4]]
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]
    const [x1, y1] = points[i]
    if (rpm <= x1) return y0 + ((rpm - x0) / (x1 - x0)) * (y1 - y0)
  }
  return 4.4
}
