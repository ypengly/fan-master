import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { FanSim } from '../../types/fan'
import { approach, MAX_RPM } from '../../utils/fanAnimation'

const RINGS = 5
const LENGTH = 2.6

/** Streaks and expanding waves in front of the grill. Mounted on the head so they follow it. */
export function Airflow({ sim, power, color, count }: { sim: RefObject<FanSim>; power: boolean; color: string; count: number }) {
  const streaks = useRef<THREE.InstancedMesh>(null)
  const rings = useRef<THREE.Group>(null)
  const strength = useRef(0)
  const travel = useRef(0)
  const seeds = useMemo(
    () => Array.from({ length: count }, () => ({ a: Math.random() * Math.PI * 2, r: Math.sqrt(Math.random()) * 0.95, p: Math.random() })),
    [count],
  )
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const target = power ? sim.current.rpm / MAX_RPM : 0
    strength.current = approach(strength.current, target, power ? 0.25 : 0.12, dt)
    const s = strength.current < 0.005 ? 0 : strength.current
    travel.current += dt * (0.12 + s * 0.75)

    const mesh = streaks.current
    if (mesh) {
      mesh.visible = s > 0
      mesh.count = Math.floor(count * Math.min(1, 0.2 + s * 0.8))
      for (let i = 0; i < mesh.count; i++) {
        const { a, r, p } = seeds[i]
        const t = (p + travel.current) % 1
        const spread = r * (1 + t * 0.45)
        const fade = Math.sin(t * Math.PI)
        dummy.position.set(Math.cos(a) * spread, Math.sin(a) * spread + Math.sin(t * 9 + a) * 0.03, 0.45 + t * LENGTH)
        dummy.scale.set(fade, fade, fade * (0.4 + s * 2.6))
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      }
      mesh.instanceMatrix.needsUpdate = true
      ;(mesh.material as THREE.MeshBasicMaterial).opacity = 0.35 + s * 0.5
    }

    rings.current?.children.forEach((child, i) => {
      const ring = child as THREE.Mesh
      const t = (i / RINGS + travel.current * 0.6) % 1
      ring.visible = s > 0
      ring.position.z = 0.42 + t * LENGTH * 0.8
      ring.scale.setScalar(0.45 + t * 0.75)
      ;(ring.material as THREE.MeshBasicMaterial).opacity = (1 - t) * Math.min(1, t * 5) * s * 0.45
    })
  })

  return (
    <group>
      <instancedMesh key={count} ref={streaks} args={[undefined, undefined, count]} frustumCulled={false} visible={false}>
        <boxGeometry args={[0.01, 0.01, 0.075]} />
        <meshBasicMaterial color={color} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </instancedMesh>
      <group ref={rings}>
        {Array.from({ length: RINGS }, (_, i) => (
          <mesh key={i} visible={false}>
            <torusGeometry args={[0.85, 0.008, 6, 80]} />
            <meshBasicMaterial color={color} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
