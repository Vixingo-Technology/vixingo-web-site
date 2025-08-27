'use client'

import { useInView } from 'framer-motion'
import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const caseStudies = [
  {
    id: 'banking',
    title: 'Global Bank Digital Transformation',
    subtitle: 'Digital banking platform',
    description: 'Implemented comprehensive digital banking platform serving 2M+ users with enhanced security and user experience.',
    results: ['2M+ Active Users', '300% Engagement Increase', '99.9% Uptime'],
  },
  {
    id: 'healthcare',
    title: 'Healthcare AI Platform',
    subtitle: 'Medical AI solutions',
    description: 'AI-powered healthcare platform adopted by 500+ hospitals worldwide, improving diagnosis accuracy by 60%.',
    results: ['500+ Hospitals', '60% Accuracy Improvement', '95% Success Rate'],
  },
  {
    id: 'retail',
    title: 'Retail Digital Innovation',
    subtitle: 'E-commerce transformation',
    description: 'Digital transformation increased sales by 300% for retail client with advanced analytics and automation.',
    results: ['300% Sales Increase', '50% Higher Conversion', '24/7 Digital Store'],
  },
  {
    id: 'manufacturing',
    title: 'Smart Manufacturing Solutions',
    subtitle: 'Industrial automation',
    description: 'IoT and AI platform for manufacturing processes, improving efficiency by 40%.',
    results: ['40% Efficiency Gain', 'Real-time Monitoring', 'Predictive Maintenance'],
  },
]

export default function CaseStudies() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [currentIndex, setCurrentIndex] = useState(0)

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

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % caseStudies.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length)
  }

  return (
    <section id="showcase" className="section-padding">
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
            Success Stories
          </motion.h2>
          <motion.p
            variants={cardVariants}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Real results from real clients. See how we've transformed businesses with our innovative technology solutions.
          </motion.p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Navigation Buttons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 glass-card rounded-full flex items-center justify-center text-white hover:text-primary-400 transition-colors"
          >
            <ChevronLeft size={24} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 glass-card rounded-full flex items-center justify-center text-white hover:text-primary-400 transition-colors"
          >
            <ChevronRight size={24} />
          </motion.button>

          {/* Cards Container */}
          <div className="flex gap-8 overflow-hidden px-16">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                variants={cardVariants}
                className="flex-shrink-0 w-full md:w-96"
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              >
                <div className="group relative h-80 perspective-1000">
                  {/* Front of Card */}
                  <motion.div
                    whileHover={{ rotateY: 180 }}
                    className="absolute inset-0 backface-hidden glass-card p-8 flex flex-col justify-center items-center text-center"
                  >
                    <div className="text-4xl mb-4">🏆</div>
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      {study.title}
                    </h3>
                    <p className="text-primary-400 font-medium mb-4">
                      {study.subtitle}
                    </p>
                    <p className="text-gray-400 text-sm">
                      Click to see results
                    </p>
                  </motion.div>

                  {/* Back of Card */}
                  <motion.div
                    whileHover={{ rotateY: 0 }}
                    className="absolute inset-0 backface-hidden glass-card p-8 bg-gradient-primary flex flex-col justify-center"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <h3 className="text-xl font-semibold text-white mb-4">
                      {study.title}
                    </h3>
                    <p className="text-white/90 text-sm mb-6">
                      {study.description}
                    </p>
                    <div className="space-y-2">
                      {study.results.map((result, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-white rounded-full" />
                          <span className="text-white/90 text-sm">{result}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dots Indicator */}
          <motion.div
            variants={cardVariants}
            className="flex justify-center space-x-2 mt-8"
          >
            {caseStudies.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex
                    ? 'bg-primary-500'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            View All Case Studies
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
