import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import type * as THREE from 'three'
import { approach } from '../../utils/fanAnimation'
import { accent, chrome, darkPlastic, plastic } from './materials'

/** Fixed outer tube, sliding chrome pole, and whatever is mounted on top (the head). */
export function FanStand({ height, children }: { height: number; children: ReactNode }) {
  const top = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (top.current) top.current.position.y = approach(top.current.position.y, height, 0.15, dt)
  })

  return (
    <group>
      <mesh material={plastic} position-y={0.7} castShadow>
        <cylinderGeometry args={[0.095, 0.115, 1.1, 32]} />
      </mesh>
      <mesh material={darkPlastic} position-y={1.28} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.14, 32]} />
      </mesh>
      <mesh material={accent} position-y={1.355}>
        <torusGeometry args={[0.105, 0.012, 8, 40]} />
      </mesh>
      <mesh material={darkPlastic} position={[0.16, 1.28, 0]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.055, 0.055, 0.09, 16]} />
      </mesh>
      <group ref={top}>
        <mesh material={chrome} position-y={1.45} castShadow>
          <cylinderGeometry args={[0.062, 0.062, 0.95, 24]} />
        </mesh>
        <mesh material={darkPlastic} position-y={1.94} castShadow>
          <cylinderGeometry args={[0.11, 0.085, 0.16, 32]} />
        </mesh>
        {children}
      </group>
    </group>
  )
}
