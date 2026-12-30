import { AnimatePresence, motion } from 'framer-motion'
import { Fan, Maximize2, Minimize2, RotateCcw } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useFanController } from '../../hooks/useFanController'
import { useFanSound } from '../../hooks/useFanSound'
import type { Speed } from '../../types/fan'
import { SPEEDS } from '../../utils/fanAnimation'
import { OscillationToggle } from '../controls/OscillationToggle'
import { PowerButton } from '../controls/PowerButton'
import { SoundToggle } from '../controls/SoundToggle'
import { SpeedControls } from '../controls/SpeedControls'
import { FanScene } from '../Fan3D/FanScene'
import { IconButton } from './IconButton'
import { SpeedIndicator } from './SpeedIndicator'
import { StatusIndicator } from './StatusIndicator'

export function Dashboard() {
  const { state, togglePower, setSpeed, toggleOscillation, toggleMuted, setHeight } = useFanController()
  const { power, speed, oscillating, muted, height } = state
  const { play, unlock } = useFanSound(state)
  const viewer = useRef<HTMLElement>(null)
  const rpmRef = useRef<HTMLSpanElement>(null)
  const [resetKey, setResetKey] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const announce = (text: string) => setToast(text)
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 1400)
    return () => clearTimeout(id)
  }, [toast])

  const handlePower = () => {
    if (!muted) unlock()
    play(power ? 'power-off' : 'power-on')
    announce(power ? 'Powering down' : `Starting · Speed ${speed}`)
    togglePower()
  }
  const handleSpeed = (level: Speed) => {
    if (level === speed) return
    play('click')
    announce(`Speed ${level} · ${SPEEDS[level].name}`)
    setSpeed(level)
  }
  const handleOscillation = () => {
    play('click')
    toggleOscillation()
  }
  const handleSound = () => {
    if (muted) unlock()
    toggleMuted()
  }

  // Native fullscreen where available; iPhone Safari lacks it, so a CSS overlay covers that case.
  const toggleFullscreen = useCallback(() => {
    const next = !fullscreen
    setFullscreen(next)
    if (next) void viewer.current?.requestFullscreen?.().catch(() => {})
    else if (document.fullscreenElement) void document.exitFullscreen()
  }, [fullscreen])

  useEffect(() => {
    const onChange = () => !document.fullscreenElement && setFullscreen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFullscreen(false)
    document.addEventListener('fullscreenchange', onChange)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div className="mx-auto flex min-h-dvh max-w-7xl flex-col gap-4 p-3 sm:p-5 lg:h-dvh lg:min-h-[720px]">
      <header className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300 to-blue-600 text-slate-950">
          <Fan size={24} className={power ? 'animate-spin' : ''} />
        </span>
        <div>
          <h1 className="text-xl font-extrabold tracking-wide">
            FAN <span className="text-cyan-300">MASTER</span>
          </h1>
          <p className="text-xs text-slate-400">Interactive 3D standing fan</p>
        </div>
      </header>

      <main className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1fr_360px]">
        <section
          ref={viewer}
          aria-label="3D fan view. Drag to rotate, scroll or pinch to zoom."
          className={`viewer overflow-hidden ${
            fullscreen ? 'fixed inset-0 z-50' : 'relative h-[52dvh] min-h-[340px] rounded-3xl border border-white/10 lg:h-auto'
          }`}
        >
          <div className="absolute inset-0 touch-none">
            <FanScene state={state} resetKey={resetKey} rpmRef={rpmRef} />
          </div>

          <div className="absolute top-3 right-3 flex gap-2">
            <SoundToggle muted={muted} onToggle={handleSound} />
            <IconButton label="Reset camera" onClick={() => setResetKey((k) => k + 1)}>
              <RotateCcw size={20} />
            </IconButton>
            <IconButton label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'} onClick={toggleFullscreen}>
              {fullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
            </IconButton>
          </div>

          <AnimatePresence>
            {power && speed === 1 && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass pointer-events-none absolute top-3 left-3 rounded-full px-3 py-1.5 text-xs font-semibold text-teal-300">
                Quiet mode
              </motion.p>
            )}
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 top-16 flex justify-center">
            <AnimatePresence>
              {toast && (
                <motion.p key={toast} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -10 }} className="glass absolute rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap">
                  {toast}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {fullscreen ? (
            <div className="glass absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-3xl p-2">
              <PowerButton compact power={power} onToggle={handlePower} />
              <SpeedControls compact power={power} speed={speed} onSelect={handleSpeed} />
            </div>
          ) : (
            <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-slate-400">Drag to rotate · Scroll or pinch to zoom</p>
          )}
        </section>

        <aside className="glass flex flex-col gap-4 rounded-3xl p-4 sm:p-5 lg:overflow-y-auto">
          <StatusIndicator power={power} speed={speed} />
          <SpeedIndicator power={power} speed={speed} rpmRef={rpmRef} />
          <PowerButton power={power} onToggle={handlePower} />
          <SpeedControls power={power} speed={speed} onSelect={handleSpeed} />
          <OscillationToggle on={oscillating} power={power} onToggle={handleOscillation} />
          <label className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-sm font-semibold">Stand height</span>
            <input type="range" min={-0.35} max={0.25} step={0.01} value={height} onChange={(e) => setHeight(Number(e.target.value))} className="mt-2 w-full accent-cyan-400" />
          </label>
        </aside>
      </main>
    </div>
  )
}
