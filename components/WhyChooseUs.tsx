'use client'

import { useInView } from 'framer-motion'
import { motion } from 'framer-motion'
import { useRef } from 'react'

const benefits = [
  {
    id: 'secure',
    title: 'Secure',
    description: 'Enterprise-grade security protocols',
    icon: '🛡️',
  },
  {
    id: 'scalable',
    title: 'Scalable',
    description: 'Grows with your business needs',
    icon: '📈',
  },
  {
    id: 'future-proof',
    title: 'Future-Proof',
    description: 'Built for tomorrow\'s technology',
    icon: '🚀',
  },
]

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="about" className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Hologram Visualization */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Hologram Container */}
              <div className="w-80 h-80 relative">
                {/* Hologram Layers */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      rotateY: [0, 360],
                      rotateX: [0, 45, 90],
                    }}
                    transition={{
                      duration: 10 + i * 2,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute inset-0 border-2 border-primary-500/30 rounded-full"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `rotateX(${i * 45}deg)`,
                    }}
                  />
                ))}
                
                {/* Center Core */}
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow">
                    <span className="font-display text-2xl font-bold text-white">VT</span>
                  </div>
                </motion.div>

                {/* Floating Particles */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-primary-500/60 rounded-full"
                    style={{
                      left: `${50 + 30 * Math.cos((i * 45 * Math.PI) / 180)}%`,
                      top: `${50 + 30 * Math.sin((i * 45 * Math.PI) / 180)}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </div>

              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-primary/20 rounded-full blur-3xl -z-10" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div variants={itemVariants}>
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-5xl font-display font-bold gradient-text mb-8"
            >
              Why Choose Us
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-400 mb-12"
            >
              We combine cutting-edge technology with proven expertise to deliver 
              innovative solutions that drive real business transformation.
            </motion.p>

            <motion.div
              variants={containerVariants}
              className="space-y-6"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.id}
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 p-4 glass-card rounded-xl group cursor-pointer"
                >
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="text-3xl group-hover:scale-110 transition-transform duration-300"
                  >
                    {benefit.icon}
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-primary-400 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <motion.div
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    className="text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    →
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              variants={itemVariants}
              className="mt-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Learn More About Us
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
