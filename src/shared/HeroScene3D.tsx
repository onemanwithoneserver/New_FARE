import { Float, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'motion/react'
import { Component, Suspense, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { Group, Mesh } from 'three'

export type HeroAnimationVariant =
  | 'skyline'
  | 'steps'
  | 'radar'
  | 'helix'
  | 'wave'
  | 'grid3d'
  | 'compass'
  | 'cards3d'
  | 'network'
  | 'pyramid'
  | 'flywheel'

const towerHeights = [1.5, 2.2, 1.25, 2.6, 1.75]
const helixIndices = [0, 1, 2, 3, 4, 5, 6, 7]
const waveCols = [-1.6, -1.05, -0.5, 0.05, 0.6, 1.15, 1.7]
const cardOffsets: [number, number, number, number][] = [
  [-0.95, 0.45, -0.4, 0.25],
  [0.15, -0.15, 0.1, -0.2],
  [1.1, 0.55, -0.7, 0.35],
  [0.5, -0.85, -0.5, -0.15],
]
const networkOrbiters: [number, number, number][] = [
  [-1.3, 0.75, -0.2],
  [1.45, 0.6, -0.5],
  [-1.1, -0.85, -0.35],
  [1.2, -0.75, 0.15],
  [0.1, 1.35, -0.6],
]

function SkylineScene({ accent }: { accent: string }) {
  const groupRef = useRef<Group>(null)
  const haloRef = useRef<Mesh>(null)

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
    if (haloRef.current) {
      haloRef.current.rotation.z -= delta * 0.16
    }
  })

  return (
    <group ref={groupRef} position={[1.35, -0.15, 0]}>
      {towerHeights.map((h, i) => (
        <Float key={h} speed={1.1 + i * 0.18} floatIntensity={0.25} rotationIntensity={0.08}>
          <mesh position={[(i - 2) * 0.52, (h - 2) * 0.35, (i % 2 === 0 ? -0.4 : -0.95)]}>
            <boxGeometry args={[0.36, h, 0.36]} />
            <meshStandardMaterial
              color={i === 3 ? accent : '#2BA699'}
              wireframe={i !== 3}
              transparent
              opacity={i === 3 ? 0.24 : 0.22}
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>
        </Float>
      ))}
      <mesh ref={haloRef} position={[0, 0.3, -0.45]} rotation={[1.25, 0.25, 0]}>
        <torusGeometry args={[1.85, 0.018, 16, 84]} />
        <meshStandardMaterial color={accent} transparent opacity={0.48} metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  )
}

function StepsScene({ accent }: { accent: string }) {
  const groupRef = useRef<Group>(null)
  const gemRef = useRef<Mesh>(null)

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.1
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.22
    }
    if (gemRef.current) {
      gemRef.current.rotation.y += delta * 0.42
      gemRef.current.rotation.x += delta * 0.18
    }
  })

  return (
    <group ref={groupRef} position={[1.2, -0.25, 0]}>
      {[0, 1, 2, 3].map((step) => (
        <mesh key={step} position={[(step - 1.5) * 0.65, (step - 1.5) * 0.38, -step * 0.15]}>
          <boxGeometry args={[0.56, 0.55 + step * 0.42, 0.48]} />
          <meshStandardMaterial
            color={step === 3 ? accent : '#3BB8AA'}
            wireframe
            transparent
            opacity={step === 3 ? 0.45 : 0.24}
          />
        </mesh>
      ))}
      <mesh ref={gemRef} position={[1.05, 1.05, 0]}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color={accent} wireframe transparent opacity={0.55} />
      </mesh>
    </group>
  )
}

function RadarScene({ accent }: { accent: string }) {
  const r1 = useRef<Mesh>(null)
  const r2 = useRef<Mesh>(null)
  const core = useRef<Mesh>(null)

  useFrame((state, delta) => {
    if (r1.current) {
      r1.current.rotation.z += delta * 0.35
      r1.current.rotation.x = Math.PI / 3 + Math.sin(state.clock.elapsedTime * 0.4) * 0.18
    }
    if (r2.current) {
      r2.current.rotation.y -= delta * 0.4
      r2.current.rotation.z += delta * 0.22
    }
    if (core.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.08
      core.current.scale.set(s, s, s)
    }
  })

  return (
    <group position={[1.45, 0, -0.2]}>
      <mesh ref={r1}>
        <torusGeometry args={[1.65, 0.022, 14, 72]} />
        <meshStandardMaterial color={accent} transparent opacity={0.5} />
      </mesh>
      <mesh ref={r2} rotation={[0.8, 0.4, 0]}>
        <torusGeometry args={[1.18, 0.02, 14, 64]} />
        <meshStandardMaterial color="#3EB1A4" transparent opacity={0.42} />
      </mesh>
      <mesh ref={core}>
        <sphereGeometry args={[0.48, 24, 24]} />
        <meshStandardMaterial color={accent} wireframe transparent opacity={0.38} />
      </mesh>
    </group>
  )
}

function HelixScene({ accent }: { accent: string }) {
  const groupRef = useRef<Group>(null)

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.32
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.14
    }
  })

  return (
    <group ref={groupRef} position={[1.4, -0.1, -0.3]} rotation={[0.15, 0, -0.2]}>
      {helixIndices.map((idx) => {
        const angle = (idx / helixIndices.length) * Math.PI * 2
        const y = (idx - 3.5) * 0.44
        return (
          <group key={idx}>
            <mesh position={[Math.cos(angle) * 0.95, y, Math.sin(angle) * 0.95]}>
              <octahedronGeometry args={[0.18, 0]} />
              <meshStandardMaterial color={idx % 2 === 0 ? accent : '#5BB7AD'} wireframe transparent opacity={0.55} />
            </mesh>
            <mesh position={[Math.cos(angle + Math.PI) * 0.95, y, Math.sin(angle + Math.PI) * 0.95]}>
              <sphereGeometry args={[0.12, 14, 14]} />
              <meshStandardMaterial color={accent} transparent opacity={0.45} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function WaveScene({ accent }: { accent: string }) {
  const groupRef = useRef<Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.children.forEach((child, i) => {
      const barScale = 0.65 + Math.abs(Math.sin(t * 1.9 + i * 0.55)) * 1.45
      child.scale.y = barScale
    })
  })

  return (
    <group ref={groupRef} position={[1.35, -0.15, -0.35]} rotation={[0.22, -0.38, 0]}>
      {waveCols.map((x, idx) => (
        <mesh key={x} position={[x, 0, (idx % 2) * -0.45]}>
          <boxGeometry args={[0.3, 1.15, 0.3]} />
          <meshStandardMaterial
            color={idx === 3 || idx === 4 ? accent : '#42ACA0'}
            wireframe
            transparent
            opacity={idx === 3 ? 0.52 : 0.28}
          />
        </mesh>
      ))}
    </group>
  )
}

function Grid3DScene({ accent }: { accent: string }) {
  const gridRef = useRef<Mesh>(null)
  const coneRef = useRef<Mesh>(null)

  useFrame((state, delta) => {
    if (gridRef.current) {
      gridRef.current.rotation.z += delta * 0.08
    }
    if (coneRef.current) {
      coneRef.current.rotation.y += delta * 0.45
      coneRef.current.position.y = 0.4 + Math.sin(state.clock.elapsedTime * 1.3) * 0.14
    }
  })

  return (
    <group position={[1.55, -0.35, -0.3]}>
      <mesh ref={gridRef} rotation={[-Math.PI / 2.6, 0, 0.4]}>
        <planeGeometry args={[4.4, 4.4, 10, 10]} />
        <meshStandardMaterial color="#3EB1A4" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh ref={coneRef} position={[0, 0.4, 0.2]}>
        <coneGeometry args={[0.62, 1.15, 6]} />
        <meshStandardMaterial color={accent} wireframe transparent opacity={0.48} />
      </mesh>
    </group>
  )
}

function CompassScene({ accent }: { accent: string }) {
  const icoRef = useRef<Mesh>(null)
  const ringA = useRef<Mesh>(null)
  const ringB = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.32
      icoRef.current.rotation.x += delta * 0.15
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.22
    if (ringB.current) ringB.current.rotation.x -= delta * 0.2
  })

  return (
    <group position={[1.25, 0.05, -0.25]}>
      <mesh ref={icoRef}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial color={accent} wireframe transparent opacity={0.34} />
      </mesh>
      <mesh ref={ringA} rotation={[1.1, 0.3, 0]}>
        <torusGeometry args={[1.55, 0.02, 16, 72]} />
        <meshStandardMaterial color="#5BB7AD" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ringB} rotation={[0.4, 1.1, 0]}>
        <torusGeometry args={[1.32, 0.018, 16, 72]} />
        <meshStandardMaterial color={accent} transparent opacity={0.45} />
      </mesh>
    </group>
  )
}

function Cards3DScene({ accent }: { accent: string }) {
  const groupRef = useRef<Group>(null)

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.12
    }
  })

  return (
    <group ref={groupRef} position={[1.45, 0.05, -0.2]}>
      {cardOffsets.map(([x, y, z, rot], i) => (
        <Float key={`${x}-${y}`} speed={1.3 + i * 0.2} floatIntensity={0.32}>
          <mesh position={[x, y, z]} rotation={[0.15, rot, rot * 0.35]}>
            <boxGeometry args={[0.85, 1.15, 0.06]} />
            <meshStandardMaterial
              color={i === 0 || i === 2 ? accent : '#42ACA0'}
              wireframe
              transparent
              opacity={0.38}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function NetworkScene({ accent }: { accent: string }) {
  const groupRef = useRef<Group>(null)
  const coreRef = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y -= delta * 0.18
    if (coreRef.current) coreRef.current.rotation.x += delta * 0.25
  })

  return (
    <group ref={groupRef} position={[1.4, 0, -0.25]}>
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial color={accent} wireframe transparent opacity={0.38} />
      </mesh>
      {networkOrbiters.map(([x, y, z], i) => (
        <Float key={`${x}-${y}`} speed={1.4 + i * 0.2} floatIntensity={0.3}>
          <mesh position={[x, y, z]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color={i % 2 === 0 ? accent : '#5BB7AD'} wireframe transparent opacity={0.55} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function PyramidScene({ accent }: { accent: string }) {
  const topRef = useRef<Mesh>(null)
  const midRef = useRef<Mesh>(null)
  const baseRef = useRef<Mesh>(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (topRef.current) {
      topRef.current.rotation.y += delta * 0.45
      topRef.current.position.y = 0.72 + Math.sin(t * 1.1) * 0.1
    }
    if (midRef.current) midRef.current.rotation.y -= delta * 0.28
    if (baseRef.current) baseRef.current.rotation.y += delta * 0.16
  })

  return (
    <group position={[1.45, -0.1, -0.2]}>
      <mesh ref={topRef} position={[0, 0.72, 0]}>
        <tetrahedronGeometry args={[0.56, 0]} />
        <meshStandardMaterial color={accent} wireframe transparent opacity={0.52} />
      </mesh>
      <mesh ref={midRef} position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.72, 1.05, 0.48, 6]} />
        <meshStandardMaterial color="#5BB7AD" wireframe transparent opacity={0.34} />
      </mesh>
      <mesh ref={baseRef} position={[0, -0.78, 0]}>
        <cylinderGeometry args={[1.15, 1.48, 0.48, 6]} />
        <meshStandardMaterial color={accent} wireframe transparent opacity={0.28} />
      </mesh>
    </group>
  )
}

function FlywheelScene({ accent }: { accent: string }) {
  const outer = useRef<Mesh>(null)
  const inner = useRef<Mesh>(null)
  const core = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (outer.current) outer.current.rotation.z += delta * 0.34
    if (inner.current) {
      inner.current.rotation.z -= delta * 0.48
      inner.current.rotation.y += delta * 0.18
    }
    if (core.current) core.current.rotation.y += delta * 0.6
  })

  return (
    <group position={[1.4, 0.05, -0.2]} rotation={[0.45, -0.35, 0]}>
      <mesh ref={outer}>
        <torusGeometry args={[1.7, 0.045, 16, 72]} />
        <meshStandardMaterial color={accent} wireframe transparent opacity={0.44} />
      </mesh>
      <mesh ref={inner}>
        <torusGeometry args={[1.1, 0.035, 16, 64]} />
        <meshStandardMaterial color="#3EB1A4" wireframe transparent opacity={0.4} />
      </mesh>
      <mesh ref={core}>
        <octahedronGeometry args={[0.52, 0]} />
        <meshStandardMaterial color={accent} wireframe transparent opacity={0.55} />
      </mesh>
    </group>
  )
}

function SceneByVariant({ variant, accent }: { variant: HeroAnimationVariant; accent: string }) {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={1.35} color="#F4DC8B" />
      <pointLight position={[-4, -2, 3]} intensity={0.9} color="#248A6E" />
      {variant === 'skyline' && <SkylineScene accent={accent} />}
      {variant === 'steps' && <StepsScene accent={accent} />}
      {variant === 'radar' && <RadarScene accent={accent} />}
      {variant === 'helix' && <HelixScene accent={accent} />}
      {variant === 'wave' && <WaveScene accent={accent} />}
      {variant === 'grid3d' && <Grid3DScene accent={accent} />}
      {variant === 'compass' && <CompassScene accent={accent} />}
      {variant === 'cards3d' && <Cards3DScene accent={accent} />}
      {variant === 'network' && <NetworkScene accent={accent} />}
      {variant === 'pyramid' && <PyramidScene accent={accent} />}
      {variant === 'flywheel' && <FlywheelScene accent={accent} />}
      <Sparkles count={28} scale={[7.2, 4.4, 3]} size={2.2} speed={0.32} opacity={0.44} color={accent} />
    </>
  )
}

function HeroMotionBackdrop({ variant }: { variant: HeroAnimationVariant }) {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return null

  if (variant === 'skyline') {
    return (
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <motion.div
          animate={{ x: ['-15%', '110%'] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-25%',
            bottom: '-25%',
            width: '32%',
            background: 'linear-gradient(105deg, transparent 0%, rgba(230,194,88,0.12) 48%, rgba(91,183,173,0.1) 60%, transparent 100%)',
            filter: 'blur(26px)',
          }}
        />
      </div>
    )
  }

  if (variant === 'radar' || variant === 'compass') {
    return (
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ scale: [0.6, 2.2], opacity: [0.35, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, delay: i * 1.7, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              right: '16%',
              top: '44%',
              width: 240,
              height: 240,
              marginTop: -120,
              marginRight: -120,
              borderRadius: '50%',
              border: `1.5px solid ${variant === 'radar' ? 'rgba(230,194,88,0.42)' : 'rgba(91,183,173,0.42)'}`,
            }}
          />
        ))}
      </div>
    )
  }

  if (variant === 'steps' || variant === 'pyramid' || variant === 'flywheel') {
    return (
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            animate={{ y: ['110%', '-30%'], opacity: [0, 0.35, 0] }}
            transition={{ duration: 6 + i * 1.2, repeat: Infinity, delay: i * 1.3, ease: 'linear' }}
            style={{
              position: 'absolute',
              left: `${18 + i * 21}%`,
              width: 2,
              height: 180,
              background: 'linear-gradient(180deg, transparent, rgba(230,194,88,0.5), rgba(62,177,164,0.35), transparent)',
            }}
          />
        ))}
      </div>
    )
  }

  if (variant === 'wave' || variant === 'helix') {
    return (
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <motion.div
          animate={{ scale: [1, 1.12, 1], rotate: [0, 8, -6, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            right: '-6%',
            top: '8%',
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(230,194,88,0.16) 0%, rgba(36,138,110,0.16) 44%, transparent 72%)',
            filter: 'blur(28px)',
          }}
        />
      </div>
    )
  }

  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <motion.div
        animate={{ y: ['-20%', '120%'] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: 110,
          background: 'linear-gradient(180deg, transparent 0%, rgba(230,194,88,0.09) 50%, transparent 100%)',
        }}
      />
    </div>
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
  variant = 'skyline',
  accent = '#E6C258',
  opacity = 0.65,
  style,
}: {
  variant?: HeroAnimationVariant
  accent?: string
  opacity?: number
  style?: CSSProperties
}) {
  const [enabled] = useState<boolean>(detectWebGLSupport)

  return (
    <>
      <HeroMotionBackdrop variant={variant} />
      {enabled && (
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
                <SceneByVariant variant={variant} accent={accent} />
              </Canvas>
            </Suspense>
          </div>
        </WebGLErrorBoundary>
      )}
    </>
  )
}

function EmblemMesh({ accent }: { accent: string }) {
  const towerRef = useRef<Group>(null)
  const orbitRef = useRef<Mesh>(null)

  useFrame((state, delta) => {
    if (towerRef.current) {
      towerRef.current.rotation.y += delta * 0.85
      towerRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.6) * 0.08
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.z -= delta * 1.1
    }
  })

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 5, 4]} intensity={2.1} color="#FFF3C4" />
      <pointLight position={[-3, -2, 3]} intensity={1.2} color="#3EB1A4" />
      <group ref={towerRef} rotation={[0.22, 0.4, 0]}>
        <mesh position={[-0.22, -0.05, 0]}>
          <boxGeometry args={[0.34, 1.05, 0.34]} />
          <meshStandardMaterial color={accent} metalness={0.78} roughness={0.22} />
        </mesh>
        <mesh position={[0.2, 0.14, 0.1]}>
          <boxGeometry args={[0.3, 1.38, 0.3]} />
          <meshStandardMaterial color="#F4DC8B" metalness={0.82} roughness={0.18} />
        </mesh>
        <mesh position={[0.2, 0.98, 0.1]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[0.22, 0.32, 4]} />
          <meshStandardMaterial color={accent} metalness={0.85} roughness={0.18} />
        </mesh>
        <mesh position={[0, -0.62, 0]}>
          <cylinderGeometry args={[0.85, 0.92, 0.12, 24]} />
          <meshStandardMaterial color="#1B766B" metalness={0.55} roughness={0.32} />
        </mesh>
      </group>
      <mesh ref={orbitRef} rotation={[1.18, 0.28, 0]}>
        <torusGeometry args={[1.15, 0.035, 16, 48]} />
        <meshStandardMaterial color={accent} metalness={0.85} roughness={0.2} />
      </mesh>
    </>
  )
}

export function HeroIcon3D({ size = 64, accent = '#E6C258' }: { size?: number; accent?: string }) {
  const [enabled] = useState<boolean>(detectWebGLSupport)

  if (!enabled) return null

  return (
    <WebGLErrorBoundary>
      <div aria-hidden="true" style={{ width: size, height: size, pointerEvents: 'none' }}>
        <Suspense fallback={null}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0.2, 3.2], fov: 38 }}
            gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
            style={{ width: '100%', height: '100%' }}
          >
            <EmblemMesh accent={accent} />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  )
}
