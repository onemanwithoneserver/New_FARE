import { Float, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Component, Suspense, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { Group, Mesh } from 'three'

function ArchitecturalPrisms({ accent }: { accent: string }) {
  const groupRef = useRef<Group>(null)
  const ringRef = useRef<Mesh>(null)

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.12
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.12
    }
  })

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#F4DC8B" />
      <pointLight position={[-4, -2, 3]} intensity={0.85} color="#248A6E" />

      <group ref={groupRef} position={[1.4, 0, 0]}>
        <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
          <mesh position={[-0.6, 0.25, -0.4]} rotation={[0.3, 0.4, 0.1]}>
            <octahedronGeometry args={[1.05, 0]} />
            <meshStandardMaterial
              color={accent}
              wireframe
              transparent
              opacity={0.34}
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>
        </Float>

        <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.35}>
          <mesh position={[0.7, -0.35, -0.9]} rotation={[0.4, -0.5, 0.2]}>
            <boxGeometry args={[1.1, 1.8, 1.1]} />
            <meshStandardMaterial
              color="#248A6E"
              wireframe
              transparent
              opacity={0.22}
              metalness={0.5}
              roughness={0.35}
            />
          </mesh>
        </Float>

        <mesh ref={ringRef} position={[0.1, 0.05, -0.6]} rotation={[1.15, 0.3, 0]}>
          <torusGeometry args={[1.75, 0.018, 16, 80]} />
          <meshStandardMaterial color={accent} transparent opacity={0.45} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      <Sparkles count={28} scale={[7, 4.2, 3]} size={2.2} speed={0.28} opacity={0.42} color={accent} />
    </>
  )
}

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const testCanvas = document.createElement('canvas')
    return Boolean(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function HeroScene3D({
  accent = '#E6C258',
  opacity = 0.65,
  style,
}: {
  accent?: string
  opacity?: number
  style?: CSSProperties
}) {
  const [enabled] = useState<boolean>(detectWebGLSupport)

  if (!enabled) return null

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity,
          ...style,
        }}
      >
        <Suspense fallback={null}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.2], fov: 42 }}
            gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
            style={{ width: '100%', height: '100%' }}
          >
            <ArchitecturalPrisms accent={accent} />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  )
}
