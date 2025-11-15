"use client"

import { motion } from 'framer-motion'
import SpaceBackground from '../SpaceBackground'

export default function Slide1Welcome() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <SpaceBackground />
      
      <div className="relative z-10 text-center px-8">
        <motion.h1
          initial={{ scale: 0, rotateZ: -180 }}
          animate={{ scale: 1, rotateZ: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-7xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
          style={{ textShadow: '0 0 30px rgba(59, 130, 246, 0.8)' }}
        >
          Welcome to Our English Session
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="space-y-4"
        >
          <p className="text-4xl text-blue-300 font-semibold">
            Embark on a Journey Through Vocabulary!
          </p>
          <p className="text-2xl text-purple-300">
            Get ready to explore words in the cosmos of language.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8, 1] }}
          transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
          className="mt-12"
        >
          <div className="inline-block px-8 py-4 bg-blue-600/30 backdrop-blur-sm border-2 border-blue-400 rounded-full">
            <span className="text-xl text-blue-200">✨ Press Next to Begin Your Journey ✨</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
