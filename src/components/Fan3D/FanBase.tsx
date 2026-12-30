import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { chrome, darkPlastic, plastic } from './materials'

export function FanBase({ power, color }: { power: boolean; color: string }) {
  const profile = useMemo(
    () =>
      [[0, 0], [0.86, 0], [0.9, 0.035], [0.88, 0.085], [0.72, 0.13], [0.35, 0.17], [0.17, 0.24], [0.13, 0.3], [0, 0.3]].map(
        ([x, y]) => new THREE.Vector2(x, y),
      ),
    [],
  )
  const light = useRef<THREE.MeshStandardMaterial>(null)
  useFrame(({ clock }) => {
    if (!light.current) return
    light.current.emissiveIntensity = power ? 1.6 + Math.sin(clock.elapsedTime * 3) * 0.4 : 0.05
  })

  return (
    <group>
      <mesh material={plastic} castShadow receiveShadow>
        <latheGeometry args={[profile, 72]} />
      </mesh>
      <mesh material={chrome} position-y={0.06} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.892, 0.018, 10, 96]} />
      </mesh>
      {/* Decorative keys and status light on the front of the base */}
      {[-0.22, 0, 0.22].map((x) => (
        <mesh key={x} material={darkPlastic} position={[x, 0.142, 0.6]} rotation-x={0.2}>
          <boxGeometry args={[0.16, 0.04, 0.12]} />
        </mesh>
      ))}
      <mesh position={[0, 0.118, 0.76]}>
        <sphereGeometry args={[0.028, 16, 16]} />
        <meshStandardMaterial ref={light} color={power ? color : '#475569'} emissive={color} />
      </mesh>
    </group>
  )
}
