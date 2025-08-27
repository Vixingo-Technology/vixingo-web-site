'use client'

import { useInView } from 'framer-motion'
import { motion } from 'framer-motion'
import { useRef } from 'react'

const industries = [
  {
    id: 'fintech',
    name: 'FinTech',
    description: 'Digital financial solutions',
    icon: '💰',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Digital health innovation',
    icon: '🏥',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    description: 'Digital commerce solutions',
    icon: '🛒',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'education',
    name: 'Education',
    description: 'EdTech innovation',
    icon: '🎓',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    description: 'Smart factory solutions',
    icon: '🏭',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'more',
    name: 'Many More +',
    description: 'Explore all industries',
    icon: '➕',
    color: 'from-gray-500 to-gray-600',
  },
]

export default function Industries() {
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
    <section id="industries" className="section-padding">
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
            Industries We Serve
          </motion.h2>
          <motion.p
            variants={cardVariants}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Transforming businesses across diverse sectors with innovative technology solutions
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                rotateY: 10,
                transition: { duration: 0.3 }
              }}
              className="group relative cursor-pointer"
            >
              <div className="glass-card p-8 h-full relative overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${industry.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Shimmer Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="text-6xl mb-6 text-center group-hover:scale-110 transition-transform duration-300"
                >
                  {industry.icon}
                </motion.div>

                {/* Content */}
                <div className="text-center relative z-10">
                  <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                    {industry.name}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    {industry.description}
                  </p>
                </div>

                {/* Hover Border */}
                <div className={`absolute inset-0 rounded-2xl border border-transparent group-hover:border-primary-500/50 transition-colors duration-300`} />
                
                {/* Corner Accent */}
                <div className={`absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-primary-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">
            Don't see your industry? We can customize solutions for any sector.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Explore All Industries
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
