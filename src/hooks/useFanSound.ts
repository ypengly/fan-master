import { useCallback, useEffect, useRef } from 'react'
import type { FanState } from '../types/fan'

type Name = 'power-on' | 'power-off' | 'fan-running' | 'click'
const names: Name[] = ['power-on', 'power-off', 'fan-running', 'click']
const running = { 1: { gain: 0.18, rate: 0.75 }, 2: { gain: 0.32, rate: 1 }, 3: { gain: 0.5, rate: 1.3 } }

interface Engine {
  ctx: AudioContext
  buffers: Partial<Record<Name, AudioBuffer>>
  loop?: { source: AudioBufferSourceNode; gain: GainNode }
}

/** Web Audio engine. Nothing is created or downloaded until the user unmutes. */
export function useFanSound({ muted, power, speed }: FanState) {
  const engine = useRef<Engine | null>(null)
  const latest = useRef({ muted, power, speed })
  latest.current = { muted, power, speed }

  const play = useCallback((name: Name) => {
    const e = engine.current
    const buffer = e?.buffers[name]
    if (!e || !buffer || latest.current.muted) return
    const source = e.ctx.createBufferSource()
    source.buffer = buffer
    source.connect(e.ctx.destination)
    source.start()
  }, [])

  const sync = useCallback(() => {
    const e = engine.current
    if (!e) return
    const { muted, power, speed } = latest.current
    const buffer = e.buffers['fan-running']
    const now = e.ctx.currentTime
    if (!e.loop && buffer && power && !muted) {
      const source = e.ctx.createBufferSource()
      const gain = e.ctx.createGain()
      source.buffer = buffer
      source.loop = true
      // Skip the silent padding MP3 encoders add, so the loop has no gap.
      source.loopStart = 0.1
      source.loopEnd = buffer.duration - 0.1
      gain.gain.value = 0
      source.connect(gain).connect(e.ctx.destination)
      source.start(0, 0.1)
      e.loop = { source, gain }
    }
    if (e.loop) {
      const target = running[speed]
      e.loop.gain.gain.setTargetAtTime(power && !muted ? target.gain : 0, now, muted ? 0.03 : 0.35)
      e.loop.source.playbackRate.setTargetAtTime(power ? target.rate : 0.5, now, 0.5)
    }
  }, [])

  /** Call from a click handler: browsers only allow audio to start after a user gesture. */
  const unlock = useCallback(() => {
    if (engine.current) {
      void engine.current.ctx.resume()
      return
    }
    const e: Engine = { ctx: new AudioContext(), buffers: {} }
    engine.current = e
    void Promise.all(
      names.map(async (name) => {
        const res = await fetch(`${import.meta.env.BASE_URL}sounds/${name}.mp3`)
        e.buffers[name] = await e.ctx.decodeAudioData(await res.arrayBuffer())
      }),
    )
      .then(sync)
      .catch((err) => console.warn('Sound unavailable', err))
  }, [sync])

  useEffect(sync, [muted, power, speed, sync])

  useEffect(
    () => () => {
      engine.current?.loop?.source.stop()
      void engine.current?.ctx.close()
      engine.current = null
    },
    [],
  )

  return { play, unlock }
}
