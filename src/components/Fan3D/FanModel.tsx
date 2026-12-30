import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { FanSim, FanState } from '../../types/fan'
import { approach, BLADE_SPACING, OSCILLATION_ANGLE, OSCILLATION_RATE, SPEEDS, visualRps } from '../../utils/fanAnimation'
import { Airflow } from './Airflow'
import { FanBase } from './FanBase'
import { FanBlades } from './FanBlades'
import { FanGrill } from './FanGrill'
import { FanStand } from './FanStand'
import { accent, chrome, darkPlastic, plastic } from './materials'

interface Props {
  state: FanState
  lowPower: boolean
  rpmRef: RefObject<HTMLSpanElement | null>
}

export function FanModel({ state, lowPower, rpmRef }: Props) {
  const { power, speed, oscillating, height } = state
  const sim = useRef<FanSim>({ rpm: 0, angle: 0, yaw: 0, yawPhase: 0 })
  const yaw = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const color = SPEEDS[speed].color

  const motorProfile = useMemo(
    () =>
      [[0, -0.6], [0.2, -0.58], [0.31, -0.5], [0.37, -0.3], [0.38, 0.12], [0.34, 0.24], [0.14, 0.28], [0, 0.28]].map(
        ([x, y]) => new THREE.Vector2(x, y),
      ),
    [],
  )

  // Single simulation step that drives every moving part.
  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05)
    const s = sim.current
    const target = power ? SPEEDS[speed].rpm : 0
    s.rpm = approach(s.rpm, target, power ? 0.7 : 0.8, dt)
    if (Math.abs(s.rpm - target) < 2) s.rpm = target

    // Cap the per-frame step so slow devices never show the blades running backwards.
    const step = Math.min(visualRps(s.rpm) * Math.PI * 2 * dt, BLADE_SPACING * 0.38)
    s.angle = (s.angle - step) % (Math.PI * 2)

    if (power && oscillating) {
      s.yawPhase += dt * OSCILLATION_RATE
      s.yaw = approach(s.yaw, Math.sin(s.yawPhase) * OSCILLATION_ANGLE, 0.25, dt)
    }
    if (yaw.current) yaw.current.rotation.y = s.yaw

    const shake = THREE.MathUtils.smoothstep(s.rpm, 800, 1200) * 0.0035
    if (head.current) {
      head.current.position.x = Math.sin(clock.elapsedTime * 71) * shake
      head.current.position.y = 2.38 + Math.sin(clock.elapsedTime * 93) * shake
    }

    if (rpmRef.current) rpmRef.current.textContent = Math.round(s.rpm).toLocaleString('en-US')
  })

  return (
    <group position-z={-0.3}>
      <FanBase power={power} color={color} />
      <FanStand height={height}>
        <group ref={yaw}>
          {/* Tilt joint */}
          <mesh material={plastic} position={[0, 2.04, 0]} castShadow>
            <boxGeometry args={[0.15, 0.2, 0.2]} />
          </mesh>
          <mesh material={chrome} position={[0, 2.06, 0]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.05, 0.05, 0.24, 20]} />
          </mesh>
          <group ref={head} position={[0, 2.38, 0]}>
            <group position-z={0.5}>
              {/* Motor housing */}
              <group position-z={-0.52}>
                <mesh material={plastic} rotation-x={Math.PI / 2} castShadow>
                  <latheGeometry args={[motorProfile, 56]} />
                </mesh>
                {[-0.42, -0.36, -0.3, -0.24].map((z) => (
                  <mesh key={z} material={darkPlastic} position-z={z}>
                    <torusGeometry args={[z < -0.4 ? 0.345 : 0.372, 0.009, 8, 64]} />
                  </mesh>
                ))}
                <mesh material={accent} position-z={0.02}>
                  <torusGeometry args={[0.383, 0.012, 8, 72]} />
                </mesh>
                {/* Oscillation pin: up means oscillating, pushed in means fixed */}
                <mesh material={darkPlastic} position={[0, oscillating ? 0.43 : 0.39, -0.1]}>
                  <cylinderGeometry args={[0.05, 0.065, 0.11, 20]} />
                </mesh>
              </group>
              <mesh material={chrome} position-z={-0.17} rotation-x={Math.PI / 2}>
                <cylinderGeometry args={[0.055, 0.055, 0.24, 20]} />
              </mesh>
              <FanGrill />
              <FanBlades sim={sim} />
              <Airflow sim={sim} power={power} color={color} count={lowPower ? 90 : 220} />
            </group>
          </group>
        </group>
      </FanStand>
    </group>
  )
}
