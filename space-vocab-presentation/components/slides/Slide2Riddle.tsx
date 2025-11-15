"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpaceBackground from '../SpaceBackground'

export default function Slide2Riddle() {
  const [showAnswer, setShowAnswer] = useState(false)

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <SpaceBackground />
      
      <div className="relative z-10 max-w-4xl mx-auto px-8">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-bold text-center mb-12 text-purple-400"
          style={{ textShadow: '0 0 20px rgba(168, 85, 247, 0.8)' }}
        >
          Solve the Riddle to Unlock the Vocab!
        </motion.h1>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-gradient-to-br from-purple-900/80 to-blue-900/80 backdrop-blur-md p-10 rounded-3xl border-2 border-purple-500 shadow-2xl shadow-purple-500/50 mb-8"
        >
          <div className="flex items-start gap-4 mb-6">
            {[...Array(3)].map((_, i) => (
              <motion.span
                key={i}
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                className="text-4xl"
              >
                ❓
              </motion.span>
            ))}
          </div>

          <p className="text-2xl text-white leading-relaxed mb-6">
            "I can make things change without lifting a finger, speed up reactions or spark a war. 
            I'm not alive, but I cause action—what am I?"
          </p>

          <div className="bg-blue-800/50 p-4 rounded-xl border border-blue-400">
            <p className="text-xl text-blue-200">
              💡 <span className="font-semibold">Hint:</span> Think of chemistry or history!
            </p>
          </div>
        </motion.div>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAnswer(!showAnswer)}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xl font-bold rounded-full shadow-lg shadow-green-500/50 hover:shadow-green-500/80 transition-all"
          >
            {showAnswer ? 'Hide Answer' : 'Reveal Answer'}
          </motion.button>
        </div>

        <AnimatePresence>
          {showAnswer && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              className="mt-8 text-center"
            >
              <div className="inline-block bg-gradient-to-r from-green-600 to-emerald-700 px-12 py-6 rounded-2xl border-2 border-green-400 shadow-2xl shadow-green-500/50">
                <p className="text-4xl font-bold text-white mb-2">✅ CATALYST</p>
                <p className="text-lg text-green-100">An agent that causes change!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
