import type { RefObject } from 'react'
import type { Speed } from '../../types/fan'
import { MAX_RPM, SPEEDS } from '../../utils/fanAnimation'

/** The number is written directly by the 3D frame loop, without React re-renders. */
export function SpeedIndicator({ power, speed, rpmRef }: { power: boolean; speed: Speed; rpmRef: RefObject<HTMLSpanElement | null> }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-xs font-semibold text-slate-400">Rotation speed</p>
        <p className="text-slate-400 tabular-nums">
          <span ref={rpmRef} data-testid="rpm" className="text-3xl font-bold text-white">0</span> RPM
        </p>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${power ? (SPEEDS[speed].rpm / MAX_RPM) * 100 : 0}%`, background: SPEEDS[speed].color }}
        />
      </div>
    </div>
  )
}
