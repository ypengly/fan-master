import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function IconButton({ label, pressed, onClick, children }: { label: string; pressed?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className="glass flex h-11 w-11 items-center justify-center rounded-xl text-slate-100 aria-pressed:text-cyan-300"
    >
      {children}
    </motion.button>
  )
}
