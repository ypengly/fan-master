import { motion } from 'framer-motion'
import { Power } from 'lucide-react'

export function PowerButton({ power, onToggle, compact = false }: { power: boolean; onToggle: () => void; compact?: boolean }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      onClick={onToggle}
      aria-pressed={power}
      aria-label={power ? 'Turn fan off' : 'Turn fan on'}
      className={`flex items-center justify-center gap-3 rounded-2xl border font-bold transition-colors ${
        compact ? 'h-12 w-12' : 'h-16 w-full text-lg'
      } ${
        power
          ? 'border-cyan-300/60 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_30px_-6px_#22d3ee]'
          : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
      }`}
    >
      <Power size={compact ? 20 : 24} strokeWidth={2.5} />
      {!compact && (power ? 'Turn off' : 'Turn on')}
    </motion.button>
  )
}
