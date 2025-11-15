"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpaceBackground from '../SpaceBackground'

interface Question {
  question: string
  options: string[]
  correctAnswer: number
}

const questions: Question[] = [
  {
    question: 'What is a synonym for "arbitrary"?',
    options: ['Rational', 'Capricious', 'Equitable'],
    correctAnswer: 1
  },
  {
    question: 'In the sentence "Enzymes are catalysts that aid in digestion," what does "catalyst" mean?',
    options: ['A blocker', 'An agent of change', 'A synonym for food'],
    correctAnswer: 1
  },
  {
    question: 'Antonym of "facilitate":',
    options: ['Ease', 'Hamper', 'Simplify'],
    correctAnswer: 1
  },
  {
    question: 'What does "incorrigible" describe?',
    options: ['Easily corrected', 'Beyond control', 'Peaceful'],
    correctAnswer: 1
  },
  {
    question: 'Example of "militant":',
    options: ['A passive protester', 'An aggressive activist', 'A quiet leader'],
    correctAnswer: 1
  },
  {
    question: '"Paramount" means:',
    options: ['Secondary', 'Chief in importance', 'Subordinate'],
    correctAnswer: 1
  },
  {
    question: 'To "rebut" is to:',
    options: ['Confirm', 'Contradict', 'Ignore'],
    correctAnswer: 1
  },
  {
    question: 'A "reprimand" is:',
    options: ['A reward', 'A scolding', 'A compliment'],
    correctAnswer: 1
  },
  {
    question: '"Servitude" is similar to:',
    options: ['Liberty', 'Bondage', 'Freedom'],
    correctAnswer: 1
  },
  {
    question: 'Opposite of "slapdash":',
    options: ['Hasty', 'Painstaking', 'Careless'],
    correctAnswer: 1
  }
]

export default function Slide13Questions() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    setShowResult(true)
    
    if (answerIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizComplete(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setQuizComplete(false)
  }

  if (quizComplete) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <SpaceBackground />
        
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          className="relative z-10 text-center"
        >
          <div className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-md p-12 rounded-3xl border-4 border-purple-500 shadow-2xl shadow-purple-500/50">
            <h2 className="text-6xl font-bold text-white mb-6">🎉 Quiz Complete! 🎉</h2>
            <p className="text-4xl text-purple-300 mb-8">
              Your Score: <span className="text-green-400 font-bold">{score}</span> / {questions.length}
            </p>
            <p className="text-2xl text-white mb-8">
              {score === questions.length ? '🌟 Perfect Score! You are a Vocab Master!' :
               score >= questions.length * 0.7 ? '✨ Great Job! Keep up the good work!' :
               '💪 Good effort! Review the words and try again!'}
            </p>
            <button
              onClick={resetQuiz}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xl font-bold rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              Retry Quiz
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <SpaceBackground />
      
      <div className="relative z-10 max-w-4xl mx-auto px-8">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-8 text-purple-400"
          style={{ textShadow: '0 0 20px rgba(168, 85, 247, 0.8)' }}
        >
          Test Your Knowledge: Vocab Quiz in Space!
        </motion.h1>

        <div className="mb-6 flex justify-between items-center">
          <div className="text-xl text-white bg-blue-600/50 px-6 py-3 rounded-full">
            Question {currentQuestion + 1} / {questions.length}
          </div>
          <div className="text-xl text-white bg-green-600/50 px-6 py-3 rounded-full">
            Score: {score}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-md p-8 rounded-3xl border-2 border-purple-500 shadow-2xl"
          >
            <h2 className="text-3xl text-white mb-8 font-semibold">
              {questions[currentQuestion].question}
            </h2>

            <div className="space-y-4">
              {questions[currentQuestion].options.map((option, index) => {
                const isCorrect = index === questions[currentQuestion].correctAnswer
                const isSelected = index === selectedAnswer
                
                let bgColor = 'bg-blue-600/30 hover:bg-blue-600/50 border-blue-500'
                if (showResult && isSelected) {
                  bgColor = isCorrect ? 'bg-green-600/50 border-green-400' : 'bg-red-600/50 border-red-400'
                } else if (showResult && isCorrect) {
                  bgColor = 'bg-green-600/50 border-green-400'
                }

                return (
                  <motion.button
                    key={index}
                    whileHover={!showResult ? { scale: 1.02 } : {}}
                    whileTap={!showResult ? { scale: 0.98 } : {}}
                    onClick={() => !showResult && handleAnswer(index)}
                    disabled={showResult}
                    className={`w-full p-6 ${bgColor} border-2 rounded-xl text-left text-xl text-white transition-all duration-300 disabled:cursor-not-allowed`}
                  >
                    <span className="font-bold mr-3">{String.fromCharCode(65 + index)}.</span>
                    {option}
                    {showResult && isCorrect && <span className="float-right">✅</span>}
                    {showResult && isSelected && !isCorrect && <span className="float-right">❌</span>}
                  </motion.button>
                )
              })}
            </div>

            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-center"
              >
                <button
                  onClick={nextQuestion}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white text-xl font-bold rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  {currentQuestion < questions.length - 1 ? 'Next Question →' : 'See Results'}
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
