import { motion } from 'framer-motion'
import type { Speed } from '../../types/fan'
import { SPEEDS } from '../../utils/fanAnimation'

export function SpeedControls({ power, speed, onSelect, compact = false }: { power: boolean; speed: Speed; onSelect: (s: Speed) => void; compact?: boolean }) {
  return (
    <div role="group" aria-label="Fan speed" className={compact ? 'flex gap-2' : 'grid grid-cols-3 gap-3'}>
      {([1, 2, 3] as const).map((level) => {
        const active = power && speed === level
        const { name, color } = SPEEDS[level]
        return (
          <motion.button
            key={level}
            type="button"
            disabled={!power}
            aria-pressed={active}
            aria-label={`Speed ${level}: ${name}`}
            onClick={() => onSelect(level)}
            whileHover={power ? { y: -3 } : undefined}
            whileTap={power ? { scale: 0.94 } : undefined}
            className={`flex flex-col items-center justify-center rounded-2xl border transition-[background,border-color,box-shadow,opacity] duration-300 disabled:cursor-not-allowed disabled:opacity-35 ${
              compact ? 'h-12 w-12' : 'h-24'
            } ${active ? 'bg-white/15' : 'border-white/10 bg-white/5 enabled:hover:bg-white/10'}`}
            style={active ? { borderColor: color, boxShadow: `0 0 24px -6px ${color}, inset 0 0 20px -12px ${color}` } : undefined}
          >
            <span className={compact ? 'text-lg font-bold' : 'text-3xl font-bold'} style={active ? { color } : undefined}>
              {level}
            </span>
            {!compact && <span className="text-xs font-medium text-slate-300">{name}</span>}
          </motion.button>
        )
      })}
    </div>
  )
}
