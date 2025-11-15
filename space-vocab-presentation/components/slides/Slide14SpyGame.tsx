"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpaceBackground from '../SpaceBackground'

const vocabWords = [
  'Arbitrary', 'Catalyst', 'Facilitate', 'Incorrigible', 'Militant',
  'Paramount', 'Rebut', 'Reprimand', 'Servitude', 'Slapdash'
]

interface Slide14SpyGameProps {
  onSpySelected: (spyPlayer: number) => void
}

export default function Slide14SpyGame({ onSpySelected }: Slide14SpyGameProps) {
  const [assignments, setAssignments] = useState<string[]>([])
  const [revealedBoxes, setRevealedBoxes] = useState<boolean[]>(new Array(14).fill(false))
  const [timeLeft, setTimeLeft] = useState(240)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [votes, setVotes] = useState<number[]>(new Array(14).fill(0))
  const [showVoting, setShowVoting] = useState(false)
  const [spyIndex, setSpyIndex] = useState<number>(-1)

  const resetGame = () => {
    const newAssignments: string[] = []
    const randomSpyIndex = Math.floor(Math.random() * 14)
    setSpyIndex(randomSpyIndex)
    onSpySelected(randomSpyIndex + 1)
    
    for (let i = 0; i < 14; i++) {
      if (i === randomSpyIndex) {
        newAssignments.push('SPY')
      } else {
        const randomWord = vocabWords[Math.floor(Math.random() * vocabWords.length)]
        newAssignments.push(randomWord)
      }
    }
    
    setAssignments(newAssignments)
    setRevealedBoxes(new Array(14).fill(false))
    setTimeLeft(240)
    setIsTimerRunning(true)
    setShowVoting(false)
    setVotes(new Array(14).fill(0))
  }

  useEffect(() => {
    if (isTimerRunning && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      setIsTimerRunning(false)
      setShowVoting(true)
    }
  }, [isTimerRunning, timeLeft])

  const toggleBox = (index: number) => {
    const newRevealed = [...revealedBoxes]
    newRevealed[index] = !newRevealed[index]
    setRevealedBoxes(newRevealed)
  }

  const handleVote = (playerIndex: number) => {
    const newVotes = [...votes]
    newVotes[playerIndex]++
    setVotes(newVotes)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const totalVotes = votes.reduce((a, b) => a + b, 0)
  const votePercentages = votes.map(v => totalVotes > 0 ? Math.round((v / totalVotes) * 100) : 0)

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-y-auto">
      <SpaceBackground variant="scary" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-12">
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-6xl font-bold text-center mb-6 text-red-500"
          style={{ textShadow: '0 0 30px rgba(239, 68, 68, 0.9)' }}
        >
          👁️ Who is the Spy? 👁️
        </motion.h1>

        <p className="text-center text-2xl text-red-300 mb-8">
          A Galactic Deception Game
        </p>

        <div className="bg-gradient-to-br from-red-900/80 to-black/80 backdrop-blur-md p-6 rounded-2xl border-2 border-red-600 mb-8">
          <p className="text-white text-lg mb-4">
            <strong>Instructions:</strong> One of you is the 'Spy' – you know a secret word from Vocab Unit 5! 
            The rest are 'Innocents' assigned a word. Ask yes/no questions to deduce the word. Vote to eliminate the Spy!
          </p>
          
          <div className="flex justify-center gap-4 mb-4">
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-800 text-white text-lg font-bold rounded-lg shadow-lg hover:scale-105 transition-transform"
            >
              🔄 Reset & Start Game
            </button>
            
            {assignments.length > 0 && (
              <div className="px-6 py-3 bg-red-800/50 border-2 border-red-500 rounded-lg text-white text-2xl font-bold">
                ⏱️ {formatTime(timeLeft)}
              </div>
            )}
          </div>
        </div>

        {assignments.length > 0 && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
              {assignments.map((assignment, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative"
                >
                  <button
                    onClick={() => toggleBox(index)}
                    className={`w-full aspect-square ${
                      revealedBoxes[index]
                        ? assignment === 'SPY'
                          ? 'bg-gradient-to-br from-red-600 to-red-900 border-red-400'
                          : 'bg-gradient-to-br from-blue-600 to-blue-900 border-blue-400'
                        : 'bg-gradient-to-br from-gray-700 to-gray-900 border-gray-500'
                    } border-2 rounded-xl p-4 text-white font-bold shadow-lg transition-all duration-300`}
                  >
                    <div className="text-sm mb-2">Player {index + 1}</div>
                    {revealedBoxes[index] ? (
                      <div className="text-lg">
                        {assignment === 'SPY' ? (
                          <div>
                            <div className="text-2xl mb-1">🕵️</div>
                            <div>You are the SPY!</div>
                          </div>
                        ) : (
                          <div>
                            <div className="text-xs mb-1">Your word is:</div>
                            <div className="font-bold">{assignment}</div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-3xl">❓</div>
                    )}
                  </button>
                  
                  {showVoting && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2"
                    >
                      <button
                        onClick={() => handleVote(index)}
                        className="w-full px-2 py-1 bg-yellow-600 hover:bg-yellow-700 text-white text-sm rounded"
                      >
                        Vote
                      </button>
                      <div className="text-center text-white text-sm mt-1">
                        {votePercentages[index]}% ({votes[index]})
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {showVoting && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center bg-yellow-900/80 backdrop-blur-md p-6 rounded-2xl border-2 border-yellow-500"
              >
                <h2 className="text-3xl font-bold text-yellow-300 mb-4">⚖️ Voting Time!</h2>
                <p className="text-xl text-white mb-4">
                  Click on a player to vote them as the spy. The player with the most votes will be revealed!
                </p>
                <p className="text-lg text-yellow-200">
                  Highest Suspect: Player {votePercentages.indexOf(Math.max(...votePercentages)) + 1} 
                  ({Math.max(...votePercentages)}%)
                </p>
              </motion.div>
            )}
          </>
        )}

        {assignments.length === 0 && (
          <div className="text-center text-white text-xl">
            Click "Reset & Start Game" to begin!
          </div>
        )}
      </div>
    </div>
  )
}
