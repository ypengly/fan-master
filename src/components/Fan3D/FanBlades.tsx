import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { FanSim } from '../../types/fan'
import { BLADE_COUNT, BLADE_SPACING, MAX_RPM } from '../../utils/fanAnimation'
import { accent, chrome, darkPlastic } from './materials'

/** A curved, twisted blade built as a parametric surface (u: root to tip, v: across the chord). */
function createBlade() {
  const U = 24
  const V = 14
  const positions: number[] = []
  const indices: number[] = []
  for (let i = 0; i <= U; i++) {
    const u = i / U
    const r = 0.16 + u * 0.82
    const round = Math.sqrt(Math.max(0, 1 - Math.pow(u, 6)))
    const half = (0.1 + 0.24 * Math.sin(u * Math.PI * 0.62)) * (0.12 + 0.88 * round)
    const sweep = 0.12 * u * u
    const pitch = 0.42 - 0.18 * u
    for (let j = 0; j <= V; j++) {
      const v = (j / V) * 2 - 1
      const x = sweep + v * half
      positions.push(x, r, v * half * Math.tan(pitch) - 0.035 * (1 - v * v))
    }
  }
  for (let i = 0; i < U; i++) {
    for (let j = 0; j < V; j++) {
      const a = i * (V + 1) + j
      const b = a + V + 1
      indices.push(a, b, a + 1, b, b + 1, a + 1)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function FanBlades({ sim }: { sim: RefObject<FanSim> }) {
  const rotor = useRef<THREE.Group>(null)
  const ghosts = useRef<THREE.Group>(null)
  const geometry = useMemo(createBlade, [])
  const bladeMaterial = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#38bdf8', roughness: 0.18, clearcoat: 1, transparent: true, opacity: 0.88, side: THREE.DoubleSide }),
    [],
  )
  const ghostMaterials = useMemo(
    () => [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })),
    [],
  )
  const discMaterial = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#67e8f9', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }),
    [],
  )

  useFrame(() => {
    const { angle, rpm } = sim.current
    const blur = THREE.MathUtils.smoothstep(rpm, 200, MAX_RPM)
    if (rotor.current) rotor.current.rotation.z = angle
    bladeMaterial.opacity = 0.88 - blur * 0.25
    discMaterial.opacity = blur * 0.16
    // Trailing copies of the blades fake motion blur. The rotor turns clockwise (negative z).
    ghostMaterials.forEach((m, i) => (m.opacity = blur * (0.22 - i * 0.06)))
    if (ghosts.current) ghosts.current.visible = blur > 0.01
  })

  const angles = Array.from({ length: BLADE_COUNT }, (_, i) => i * BLADE_SPACING)

  return (
    <group position-z={-0.02}>
      <group ref={rotor}>
        {angles.map((a) => (
          <mesh key={a} geometry={geometry} material={bladeMaterial} rotation-z={a} castShadow />
        ))}
        <group ref={ghosts}>
          {ghostMaterials.map((material, i) =>
            angles.map((a) => (
              <mesh key={`${i}-${a}`} geometry={geometry} material={material} rotation-z={a + (i + 1) * 0.15} />
            )),
          )}
        </group>
        {/* Motor hub */}
        <mesh material={darkPlastic} rotation-x={Math.PI / 2} castShadow>
          <cylinderGeometry args={[0.21, 0.23, 0.19, 40]} />
        </mesh>
        <mesh material={chrome} position-z={0.095} rotation-x={Math.PI / 2} scale={[1, 0.45, 1]}>
          <sphereGeometry args={[0.19, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        <mesh material={accent} position={[0, 0.11, 0.165]}>
          <sphereGeometry args={[0.018, 12, 12]} />
        </mesh>
      </group>
      <mesh material={discMaterial}>
        <ringGeometry args={[0.22, 0.99, 64]} />
      </mesh>
    </group>
  )
}
