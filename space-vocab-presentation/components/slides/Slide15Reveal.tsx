"use client"

import { motion } from 'framer-motion'
import SpaceBackground from '../SpaceBackground'

interface Slide15RevealProps {
  spyPlayer: number | null
}

export default function Slide15Reveal({ spyPlayer }: Slide15RevealProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <SpaceBackground variant="scary" />
      
      <div className="relative z-10 text-center px-8">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, type: "spring" }}
        >
          <h1 className="text-7xl font-bold mb-12 text-red-500" style={{ textShadow: '0 0 40px rgba(239, 68, 68, 1)' }}>
            🎭 The Spy is Revealed! 🎭
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-gradient-to-br from-red-900/90 to-purple-900/90 backdrop-blur-md p-12 rounded-3xl border-4 border-red-500 shadow-2xl shadow-red-500/50 max-w-3xl mx-auto"
        >
          {spyPlayer !== null ? (
            <>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-9xl mb-6"
              >
                🕵️
              </motion.div>
              
              <p className="text-5xl font-bold text-white mb-6">
                The Spy was Player {spyPlayer}!
              </p>
              
              <p className="text-3xl text-red-300 mb-8">
                Did the innocents catch them, or did the spy escape into the void?
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="space-y-4"
              >
                <p className="text-2xl text-yellow-300">
                  ⭐ If caught: Innocents win! ⭐
                </p>
                <p className="text-2xl text-purple-300">
                  🌌 If escaped: The Spy wins! 🌌
                </p>
              </motion.div>
            </>
          ) : (
            <>
              <p className="text-4xl text-white mb-6">
                The spy game hasn't been played yet!
              </p>
              <p className="text-2xl text-gray-300">
                Go back to the previous slide to start the game.
              </p>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-12"
        >
          <p className="text-2xl text-white">
            Press Next to conclude our journey...
          </p>
        </motion.div>
      </div>
    </div>
  )
}
