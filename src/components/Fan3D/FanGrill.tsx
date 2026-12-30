import { useMemo } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { accent, chrome, darkPlastic, grillMetal } from './materials'

const R = 1.12
const RIM_Z = 0.04

/** Domed wire cage: curved spokes plus concentric rings, merged into one draw call. */
function createCage(centerZ: number, spokes: number, rings: number[], swirl: number) {
  const z = (r: number) => RIM_Z + (centerZ - RIM_Z) * (1 - Math.pow(r / R, 2.6))
  const parts: THREE.BufferGeometry[] = []
  for (let i = 0; i < spokes; i++) {
    const base = (i / spokes) * Math.PI * 2
    const points = Array.from({ length: 12 }, (_, k) => {
      const t = k / 11
      const r = 0.24 + t * (R - 0.24)
      const a = base + swirl * t
      return new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, z(r))
    })
    parts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 16, 0.006, 5))
  }
  for (const r of rings) {
    parts.push(new THREE.TorusGeometry(r, 0.008, 6, 96).translate(0, 0, z(r)))
  }
  const merged = mergeGeometries(parts)
  parts.forEach((p) => p.dispose())
  return merged
}

function createBadge() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#0b1730'
  ctx.fillRect(0, 0, 256, 256)
  ctx.fillStyle = '#e0f7ff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '700 96px system-ui, sans-serif'
  ctx.fillText('FM', 128, 114)
  ctx.font = '600 24px system-ui, sans-serif'
  ctx.fillText('FAN MASTER', 128, 184)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export function FanGrill() {
  const front = useMemo(() => createCage(0.34, 56, [0.25, 0.55, 0.86], 0.35), [])
  const back = useMemo(() => createCage(-0.27, 36, [0.45, 0.82], 0), [])
  const badge = useMemo(createBadge, [])

  return (
    <group>
      <mesh geometry={front} material={grillMetal} />
      <mesh geometry={back} material={grillMetal} />
      {/* Outer rim */}
      <mesh material={chrome} position-z={RIM_Z} castShadow>
        <torusGeometry args={[R, 0.038, 16, 128]} />
      </mesh>
      <mesh material={darkPlastic} position-z={RIM_Z - 0.045}>
        <torusGeometry args={[R, 0.018, 8, 128]} />
      </mesh>
      {/* Front badge */}
      <group position-z={0.35}>
        <mesh material={chrome} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.255, 0.255, 0.035, 48]} />
        </mesh>
        <mesh position-z={0.019}>
          <circleGeometry args={[0.22, 48]} />
          <meshStandardMaterial map={badge} roughness={0.35} />
        </mesh>
        <mesh material={accent} position-z={0.02}>
          <torusGeometry args={[0.222, 0.008, 8, 64]} />
        </mesh>
      </group>
    </group>
  )
}
