'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Faster loading with shorter intervals
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setIsLoading(false), 200) // Reduced from 500ms
          return 100
        }
        return prev + Math.random() * 20 // Increased increment for faster loading
      })
    }, 50) // Reduced from 100ms

    return () => clearInterval(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }} // Reduced from 0.5s
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-dark"
        >
          <div className="text-center">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }} // Reduced from 0.8s
              className="mb-6" // Reduced margin
            >
              <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
                <span className="font-display text-xl font-bold text-white">VT</span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }} // Reduced duration and delay
              className="font-display text-2xl font-bold gradient-text mb-3"
            >
              Vixingo Tech
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }} // Reduced duration and delay
              className="text-gray-400 mb-6"
            >
              Loading technology solutions...
            </motion.p>

            {/* Progress Bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }} // Reduced from 0.3s
              className="w-56 h-2 bg-gray-800 rounded-full overflow-hidden mx-auto"
            >
              <div className="h-full bg-gradient-primary rounded-full" />
            </motion.div>

            {/* Progress Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }} // Reduced duration and delay
              className="text-sm text-gray-500 mt-3"
            >
              {Math.round(progress)}%
            </motion.p>

            {/* Loading Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }} // Reduced duration and delay
              className="flex justify-center mt-4 space-x-2"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1, // Reduced from 1.5s
                    repeat: Infinity,
                    delay: i * 0.15, // Reduced delay
                  }}
                  className="w-2 h-2 bg-primary-500 rounded-full"
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
