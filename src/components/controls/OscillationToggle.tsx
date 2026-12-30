import { motion } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'

export function OscillationToggle({ on, power, onToggle }: { on: boolean; power: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition-colors hover:bg-white/10"
    >
      <MoveHorizontal size={20} className="text-cyan-300" />
      <span className="flex-1">
        <span className="block text-sm font-semibold">Oscillation</span>
        <span className="block text-xs text-slate-400">{!on ? 'Off' : power ? 'Sweeping left to right' : 'On, starts with the fan'}</span>
      </span>
      <span className={`flex h-7 w-12 rounded-full p-1 transition-colors ${on ? 'justify-end bg-cyan-400' : 'justify-start bg-slate-600'}`}>
        <motion.span layout className="h-5 w-5 rounded-full bg-white shadow" />
      </span>
    </button>
  )
}
