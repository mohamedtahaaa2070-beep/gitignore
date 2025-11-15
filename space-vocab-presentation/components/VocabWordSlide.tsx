"use client"

import { motion } from 'framer-motion'
import SpaceBackground from './SpaceBackground'

interface VocabWordSlideProps {
  word: string
  partOfSpeech: string
  definition: string
  synonyms: string[]
  antonyms: string[]
  examples: string[]
  color?: string
  orbAnimation?: 'expand' | 'explode' | 'glide' | 'spin' | 'pulse' | 'rise' | 'counter' | 'flash' | 'break' | 'scatter'
}

export default function VocabWordSlide({
  word,
  partOfSpeech,
  definition,
  synonyms,
  antonyms,
  examples,
  color = '#3b82f6',
  orbAnimation = 'expand'
}: VocabWordSlideProps) {
  
  const getOrbAnimation = () => {
    switch (orbAnimation) {
      case 'explode':
        return {
          initial: { scale: 0, rotate: 0 },
          animate: { scale: [0, 1.5, 1], rotate: [0, 180, 360] },
          transition: { duration: 1.2 } as const
        }
      case 'glide':
        return {
          initial: { x: -200, opacity: 0 },
          animate: { x: 0, opacity: 1 },
          transition: { duration: 1 } as const
        }
      case 'spin':
        return {
          initial: { scale: 0, rotate: -360 },
          animate: { scale: 1, rotate: 0 },
          transition: { duration: 1.5 } as const
        }
      case 'pulse':
        return {
          initial: { scale: 0 },
          animate: { scale: [0, 1.2, 0.9, 1] },
          transition: { duration: 1 } as const
        }
      case 'rise':
        return {
          initial: { y: 100, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 1 } as const
        }
      case 'counter':
        return {
          initial: { scale: 0, x: -100 },
          animate: { scale: 1, x: 0 },
          transition: { duration: 1 } as const
        }
      case 'flash':
        return {
          initial: { opacity: 0, scale: 0.5 },
          animate: { opacity: [0, 1, 0.8, 1], scale: [0.5, 1.3, 1] },
          transition: { duration: 1 } as const
        }
      case 'break':
        return {
          initial: { scale: 1.5, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          transition: { duration: 1 } as const
        }
      case 'scatter':
        return {
          initial: { scale: 0, rotate: 180 },
          animate: { scale: [0, 1.3, 1], rotate: [180, -180, 0] },
          transition: { duration: 1.2 } as const
        }
      default: // expand
        return {
          initial: { scale: 0 },
          animate: { scale: [0, 1.2, 1] },
          transition: { duration: 1 } as const
        }
    }
  }

  const orbAnim = getOrbAnimation()

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <SpaceBackground />
      
      <div className="relative z-10 max-w-6xl mx-auto px-8 py-12">
        <motion.div
          {...orbAnim}
          className="text-center mb-8"
        >
          <div 
            className="inline-block px-12 py-6 rounded-full border-4 shadow-2xl"
            style={{ 
              borderColor: color,
              backgroundColor: `${color}20`,
              boxShadow: `0 0 40px ${color}80`
            }}
          >
            <h1 className="text-6xl font-bold text-white mb-2">{word}</h1>
            <p className="text-2xl text-gray-300 italic">({partOfSpeech})</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-md p-8 rounded-3xl border-2 border-gray-700 shadow-2xl"
        >
          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-blue-400 mb-3">Definition:</h3>
            <p className="text-xl text-white leading-relaxed">{definition}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-xl font-semibold text-green-400 mb-3">✓ Synonyms:</h3>
              <div className="flex flex-wrap gap-2">
                {synonyms.map((syn, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + idx * 0.1 }}
                    className="px-4 py-2 bg-green-600/30 border border-green-500 rounded-full text-green-200"
                  >
                    {syn}
                  </motion.span>
                ))}
              </div>
            </div>

            {antonyms.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-red-400 mb-3">✗ Antonyms:</h3>
                <div className="flex flex-wrap gap-2">
                  {antonyms.map((ant, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + idx * 0.1 }}
                      className="px-4 py-2 bg-red-600/30 border border-red-500 rounded-full text-red-200"
                    >
                      {ant}
                    </motion.span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xl font-semibold text-purple-400 mb-3">📝 Examples:</h3>
            <div className="space-y-3">
              {examples.map((example, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + idx * 0.2 }}
                  className="flex items-start gap-3 bg-purple-900/30 p-4 rounded-xl border border-purple-700"
                >
                  <span className="text-purple-400 font-bold">{idx + 1}.</span>
                  <p className="text-white flex-1">{example}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
