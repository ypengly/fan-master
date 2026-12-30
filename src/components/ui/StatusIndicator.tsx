import { AnimatePresence, motion } from 'framer-motion'
import type { Speed } from '../../types/fan'
import { SPEEDS } from '../../utils/fanAnimation'

export function StatusIndicator({ power, speed }: { power: boolean; speed: Speed }) {
  const color = power ? SPEEDS[speed].color : '#64748b'
  return (
    <div className="flex items-center gap-3" role="status" aria-live="polite">
      <span className="relative flex h-3 w-3">
        {power && <span className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ background: color }} />}
        <span className="relative h-3 w-3 rounded-full transition-colors" style={{ background: color }} />
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={power ? speed : 'off'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }}>
          <p className="text-lg leading-tight font-bold">{power ? 'ON' : 'OFF'}</p>
          <p className="text-xs text-slate-400">{power ? `Level ${speed} · ${SPEEDS[speed].note}` : 'Press power to start'}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
