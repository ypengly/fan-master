import { Environment, Lightformer, OrbitControls, PerformanceMonitor } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState, type ComponentRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { FanState } from '../../types/fan'
import { SPEEDS } from '../../utils/fanAnimation'
import { FanModel } from './FanModel'

const TARGET = new THREE.Vector3(0, 1.78, 0)
const DIRECTION = new THREE.Vector3(0.5, 0.12, 0.86).normalize()

/** Frames the whole fan for any screen shape, and glides back there on reset. */
function CameraRig({ resetKey }: { resetKey: number }) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const camera = useThree((s) => s.camera)
  const { width, height } = useThree((s) => s.size)
  const home = useRef(new THREE.Vector3())
  const returning = useRef(false)
  const first = useRef(true)

  useEffect(() => {
    const t = Math.tan(THREE.MathUtils.degToRad(35 / 2))
    const distance = Math.max(2.3 / t, 1.6 / (t * (width / height)))
    home.current.copy(DIRECTION).multiplyScalar(distance).add(TARGET)
    if (first.current) {
      camera.position.copy(home.current)
      controls.current?.update()
      first.current = false
    } else returning.current = true
  }, [width, height, resetKey, camera])

  useFrame((_, dt) => {
    if (!returning.current) return
    camera.position.lerp(home.current, 1 - Math.exp(-dt * 7))
    controls.current?.target.lerp(TARGET, 1 - Math.exp(-dt * 7))
    controls.current?.update()
    if (camera.position.distanceTo(home.current) < 0.01) returning.current = false
  })

  return (
    <OrbitControls
      ref={controls}
      target={[TARGET.x, TARGET.y, TARGET.z]}
      enablePan={false}
      enableDamping
      minDistance={4}
      maxDistance={20}
      minPolarAngle={0.5}
      maxPolarAngle={Math.PI / 2 + 0.05}
      onStart={() => (returning.current = false)}
    />
  )
}

const lowPower =
  typeof window !== 'undefined' &&
  (window.matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency ?? 8) <= 4)

export function FanScene({ state, resetKey, rpmRef }: { state: FanState; resetKey: number; rpmRef: RefObject<HTMLSpanElement | null> }) {
  const [dpr, setDpr] = useState(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2))
  const glow = state.power ? SPEEDS[state.speed].color : '#1e3a8a'

  return (
    <Canvas shadows={lowPower ? false : 'percentage'} dpr={dpr} camera={{ fov: 35, position: [4, 2.5, 7] }} gl={{ antialias: true, alpha: true }}>
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <hemisphereLight args={['#dbeafe', '#0b1020', 0.7]} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={1.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={5}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0005}
      />
      <pointLight position={[-3, 2.5, -1]} intensity={18} color={glow} />

      {/* Studio reflections generated in the scene, so no HDR download is needed. */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={3} position={[0, 5, 2]} scale={[6, 3, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={1.6} position={[-5, 2, 1]} scale={[2, 5, 1]} target={[0, 0, 0]} color="#93c5fd" />
        <Lightformer intensity={1.6} position={[5, 1, -2]} scale={[2, 5, 1]} target={[0, 0, 0]} color="#67e8f9" />
      </Environment>

      <FanModel state={state} lowPower={lowPower} rpmRef={rpmRef} />

      {/* Floor: soft disc plus real-time shadow */}
      <mesh rotation-x={-Math.PI / 2} position-y={-0.012}>
        <circleGeometry args={[2.1, 72]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.07} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.005} receiveShadow>
        <circleGeometry args={[3.5, 72]} />
        <shadowMaterial opacity={0.4} />
      </mesh>

      <CameraRig resetKey={resetKey} />
    </Canvas>
  )
}
