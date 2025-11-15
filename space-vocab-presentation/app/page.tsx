"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Slide1Welcome from '@/components/slides/Slide1Welcome'
import Slide2Riddle from '@/components/slides/Slide2Riddle'
import Slide3Arbitrary from '@/components/slides/Slide3Arbitrary'
import Slide4Catalyst from '@/components/slides/Slide4Catalyst'
import Slide5Facilitate from '@/components/slides/Slide5Facilitate'
import Slide6Incorrigible from '@/components/slides/Slide6Incorrigible'
import Slide7Militant from '@/components/slides/Slide7Militant'
import Slide8Paramount from '@/components/slides/Slide8Paramount'
import Slide9Rebut from '@/components/slides/Slide9Rebut'
import Slide10Reprimand from '@/components/slides/Slide10Reprimand'
import Slide11Servitude from '@/components/slides/Slide11Servitude'
import Slide12Slapdash from '@/components/slides/Slide12Slapdash'
import Slide13Questions from '@/components/slides/Slide13Questions'
import Slide14SpyGame from '@/components/slides/Slide14SpyGame'
import Slide15Reveal from '@/components/slides/Slide15Reveal'
import Slide16Goodbye from '@/components/slides/Slide16Goodbye'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [spyPlayer, setSpyPlayer] = useState<number | null>(null)

  const slides = [
    <Slide1Welcome key="slide1" />,
    <Slide2Riddle key="slide2" />,
    <Slide3Arbitrary key="slide3" />,
    <Slide4Catalyst key="slide4" />,
    <Slide5Facilitate key="slide5" />,
    <Slide6Incorrigible key="slide6" />,
    <Slide7Militant key="slide7" />,
    <Slide8Paramount key="slide8" />,
    <Slide9Rebut key="slide9" />,
    <Slide10Reprimand key="slide10" />,
    <Slide11Servitude key="slide11" />,
    <Slide12Slapdash key="slide12" />,
    <Slide13Questions key="slide13" />,
    <Slide14SpyGame key="slide14" onSpySelected={setSpyPlayer} />,
    <Slide15Reveal key="slide15" spyPlayer={spyPlayer} />,
    <Slide16Goodbye key="slide16" />,
  ]

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 1.2, rotateY: 90 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full h-full"
        >
          {slides[currentSlide]}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 z-50">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-blue-500/50"
        >
          Previous
        </button>
        
        <div className="px-6 py-3 bg-purple-900/80 backdrop-blur-sm text-white rounded-lg font-semibold">
          {currentSlide + 1} / {slides.length}
        </div>
        
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-blue-500/50"
        >
          Next
        </button>
      </div>

      {/* Slide Indicator */}
      <div className="fixed top-8 right-8 flex flex-col gap-2 z-50">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? 'bg-blue-500 scale-125 shadow-lg shadow-blue-500/50'
                : 'bg-gray-500 hover:bg-gray-400'
            }`}
            title={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
