"use client"

import { motion } from 'framer-motion'
import SpaceBackground from '../SpaceBackground'

export default function Slide16Goodbye() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <SpaceBackground variant="peaceful" />
      
      <div className="relative z-10 text-center px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <h1 className="text-7xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
              style={{ textShadow: '0 0 30px rgba(147, 51, 234, 0.6)' }}>
            Goodbye, Space Explorers!
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="space-y-6"
        >
          <p className="text-4xl text-purple-300 font-semibold">
            Thanks for joining our English session.
          </p>
          
          <p className="text-3xl text-blue-300">
            May your vocab journey continue among the stars! ✨
          </p>

          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-8xl my-12"
          >
            🚀
          </motion.div>

          <div className="bg-gradient-to-r from-purple-900/60 to-blue-900/60 backdrop-blur-md px-12 py-6 rounded-full border-2 border-purple-500 inline-block">
            <p className="text-2xl text-white font-semibold">
              Session End
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.7, 1] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="mt-16"
        >
          <p className="text-xl text-gray-400">
            Keep exploring, keep learning, keep growing 🌟
          </p>
        </motion.div>
      </div>
    </div>
  )
}
