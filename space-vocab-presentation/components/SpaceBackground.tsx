"use client"

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Sphere } from '@react-three/drei'
import * as THREE from 'three'

function AnimatedStars() {
  const starsRef = useRef<any>(null)
  
  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.x = state.clock.elapsedTime * 0.05
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.075
    }
  })
  
  return <Stars ref={starsRef} radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
}

function FloatingPlanet({ position, color, size }: { position: [number, number, number], color: string, size: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.5
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })
  
  return (
    <Sphere ref={meshRef} args={[size, 32, 32]} position={position}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
    </Sphere>
  )
}

export default function SpaceBackground({ variant = 'default' }: { variant?: 'default' | 'scary' | 'peaceful' }) {
  const planets = useMemo(() => {
    if (variant === 'scary') {
      return [
        { position: [-8, 2, -10] as [number, number, number], color: '#ff0000', size: 1 },
        { position: [8, -2, -12] as [number, number, number], color: '#8b0000', size: 0.8 },
      ]
    } else if (variant === 'peaceful') {
      return [
        { position: [-6, 1, -8] as [number, number, number], color: '#4169e1', size: 1.2 },
        { position: [7, -1, -10] as [number, number, number], color: '#9370db', size: 0.9 },
      ]
    }
    return [
      { position: [-7, 2, -10] as [number, number, number], color: '#4169e1', size: 1 },
      { position: [7, -2, -12] as [number, number, number], color: '#9370db', size: 0.8 },
      { position: [0, 3, -15] as [number, number, number], color: '#00ff88', size: 0.6 },
    ]
  }, [variant])

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <AnimatedStars />
        {planets.map((planet, index) => (
          <FloatingPlanet key={index} {...planet} />
        ))}
      </Canvas>
    </div>
  )
}
