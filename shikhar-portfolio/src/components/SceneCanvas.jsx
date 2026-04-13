import { AdaptiveDpr, Environment } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { CyberWorld } from './scene/CyberWorld'

export function SceneCanvas({ scrollProgress }) {
  return (
    <Canvas
      dpr={[1, 1.35]}
      camera={{ position: [0.2, 0.4, 6.9], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="scene-canvas"
    >
      <Suspense fallback={null}>
        <CyberWorld scrollProgress={scrollProgress} />
        <Environment preset="night" />
        <AdaptiveDpr pixelated />
      </Suspense>
    </Canvas>
  )
}
