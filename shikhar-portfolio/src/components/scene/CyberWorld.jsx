import { Float, PointMaterial, Points, Sparkles, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function pseudo(index, seed = 1) {
  const value = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453
  return value - Math.floor(value)
}

function GLTFBrain() {
  const rootRef = useRef(null)
  const { scene } = useGLTF('/models/ai-brain.glb')
  const cloned = useMemo(() => clone(scene), [scene])

  useFrame((state) => {
    if (!rootRef.current) return
    rootRef.current.rotation.y = state.clock.elapsedTime * 0.22
    rootRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12
  })

  return (
    <group ref={rootRef} position={[0, 0.1, 0]} scale={0.011}>
      <primitive object={cloned} />
      <mesh scale={105}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.06} />
      </mesh>
    </group>
  )
}

function GLTFHologramRings() {
  const ringRef = useRef(null)
  const { scene } = useGLTF('/models/hologram-rings.glb')
  const cloned = useMemo(() => clone(scene), [scene])

  useFrame((state) => {
    if (!ringRef.current) return
    ringRef.current.rotation.y = -state.clock.elapsedTime * 0.12
    ringRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.45) * 0.08
  })

  return (
    <group ref={ringRef} position={[0, -1.7, 0]} scale={0.18}>
      <primitive object={cloned} />
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.06, 0]}>
        <ringGeometry args={[2.8, 3.2, 72]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.09, 0]}>
        <ringGeometry args={[3.6, 3.76, 96]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function FloatingUIPanels() {
  const panelGroupRef = useRef(null)
  const { scene } = useGLTF('/models/ui-panel.glb')
  const panelA = useMemo(() => clone(scene), [scene])
  const panelB = useMemo(() => clone(scene), [scene])
  const panelC = useMemo(() => clone(scene), [scene])

  useFrame((state) => {
    if (!panelGroupRef.current) return
    const t = state.clock.elapsedTime
    panelGroupRef.current.rotation.y = Math.sin(t * 0.25) * 0.15
    panelGroupRef.current.position.y = Math.sin(t * 0.4) * 0.1
  })

  return (
    <group ref={panelGroupRef}>
      <Float speed={1.3} rotationIntensity={0.35} floatIntensity={0.7}>
        <group position={[-2.6, 0.9, -1.4]} scale={0.65}>
          <primitive object={panelA} />
        </group>
      </Float>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.8}>
        <group position={[2.4, 0.3, -1.8]} rotation={[0, -0.4, 0]} scale={0.5}>
          <primitive object={panelB} />
        </group>
      </Float>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.75}>
        <group position={[1.9, -1.1, -1.1]} rotation={[0.15, 0.2, -0.1]} scale={0.42}>
          <primitive object={panelC} />
        </group>
      </Float>
    </group>
  )
}

function OrbitingShards() {
  const groupRef = useRef(null)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
    groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.15) * 0.2
  })

  const shards = useMemo(
    () =>
      [...Array(26)].map((_, index) => ({
        index,
        radius: 2 + pseudo(index, 2) * 1.4,
        yOffset: -0.6 + pseudo(index, 3) * 1.2,
        size: 0.04 + pseudo(index, 4) * 0.08,
      })),
    [],
  )

  return (
    <group ref={groupRef}>
      {shards.map((shard) => (
        <mesh
          key={shard.index}
          position={[
            Math.cos(shard.index) * shard.radius,
            shard.yOffset,
            Math.sin(shard.index) * shard.radius,
          ]}
          scale={shard.size}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={shard.index % 2 ? '#22d3ee' : '#a78bfa'}
            emissive={shard.index % 2 ? '#06b6d4' : '#8b5cf6'}
            emissiveIntensity={1.2}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  )
}

function StarCloud() {
  const points = useMemo(() => {
    const positions = new Float32Array(3000)

    for (let i = 0; i < positions.length; i += 3) {
      const seed = i / 3
      positions[i] = (pseudo(seed, 11) - 0.5) * 24
      positions[i + 1] = (pseudo(seed, 17) - 0.5) * 14
      positions[i + 2] = (pseudo(seed, 23) - 0.5) * 18
    }

    return positions
  }, [])

  return (
    <Points positions={points} stride={3} frustumCulled>
      <PointMaterial color="#67e8f9" size={0.02} sizeAttenuation depthWrite={false} transparent />
    </Points>
  )
}

export function CyberWorld({ scrollProgress }) {
  const groupRef = useRef(null)
  const cameraTarget = useMemo(() => new THREE.Vector3(), [])
  const lookAtTarget = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    if (!groupRef.current) return

    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = t * 0.04 + scrollProgress * 0.25
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.1

    const targetX = THREE.MathUtils.lerp(0.15, -1.45, scrollProgress)
    const targetY = THREE.MathUtils.lerp(0.45, 1.15, scrollProgress)
    const targetZ = THREE.MathUtils.lerp(6.9, 4.5, scrollProgress)
    const lookX = THREE.MathUtils.lerp(0, 0.45, scrollProgress)
    const lookY = THREE.MathUtils.lerp(0, -0.2, scrollProgress)

    cameraTarget.set(targetX, targetY, targetZ)
    state.camera.position.lerp(cameraTarget, 0.05)
    lookAtTarget.set(lookX, lookY, 0)
    state.camera.lookAt(lookAtTarget)
  })

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.4} color="#67e8f9" />
      <directionalLight position={[2.5, 2, 3]} intensity={2.1} color="#a78bfa" />
      <pointLight position={[-3, 1, 2]} intensity={30} distance={10} color="#22d3ee" />

      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.7}>
        <GLTFBrain />
      </Float>
      <GLTFHologramRings />
      <FloatingUIPanels />
      <OrbitingShards />
      <StarCloud />
      <Sparkles count={70} speed={0.35} opacity={0.8} color="#67e8f9" size={2.6} />
    </group>
  )
}

useGLTF.preload('/models/ai-brain.glb')
useGLTF.preload('/models/hologram-rings.glb')
useGLTF.preload('/models/ui-panel.glb')
