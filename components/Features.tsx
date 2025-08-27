'use client'

import { useInView } from 'framer-motion'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

const features = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Intelligent Solutions',
    icon: '🤖',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'cloud',
    title: 'Cloud Solutions',
    description: 'Scalable Infrastructure',
    icon: '☁️',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 'security',
    title: 'Cybersecurity',
    description: 'Advanced Protection',
    icon: '🔒',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    id: 'digital',
    title: 'Digital Transformation',
    description: 'Business Innovation',
    icon: '🚀',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    id: 'data',
    title: 'Data Analytics',
    description: 'Insights & Intelligence',
    icon: '📊',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'iot',
    title: 'IoT Solutions',
    description: 'Connected Technology',
    icon: '🌐',
    gradient: 'from-teal-500 to-blue-500',
  },
]

export default function Features() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="solutions" className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <motion.h2
            variants={cardVariants}
            className="text-3xl md:text-5xl font-display font-bold gradient-text mb-6"
          >
            Our Solutions
          </motion.h2>
          <motion.p
            variants={cardVariants}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Discover our comprehensive technology solutions designed to drive your business forward
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className="glass-card p-8 h-full relative overflow-hidden">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={cn(
                    'w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold text-white mb-6 mx-auto shadow-glow',
                    `bg-gradient-to-br ${feature.gradient}`
                  )}
                >
                  {feature.icon}
                </motion.div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    {feature.description}
                  </p>
                </div>

                {/* Hover Border */}
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-primary-500/50 transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
