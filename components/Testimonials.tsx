'use client'

import { useInView } from 'framer-motion'
import { motion } from 'framer-motion'
import { useRef } from 'react'

const testimonials = [
  {
    id: 'john',
    name: 'John Doe',
    role: 'CEO',
    company: 'Innovation Corp',
    content: 'Vixingo Tech transformed our digital presence with cutting-edge technology solutions that exceeded our expectations.',
    avatar: 'JD',
    rating: 5,
  },
  {
    id: 'jane',
    name: 'Jane Smith',
    role: 'CTO',
    company: 'FutureTech',
    content: 'The AI and digital solutions they built for us have revolutionized how our customers interact with our products.',
    avatar: 'JS',
    rating: 5,
  },
  {
    id: 'mike',
    name: 'Mike Johnson',
    role: 'VP of Technology',
    company: 'Digital Solutions Inc',
    content: 'Their expertise in technology innovation and attention to detail made our project a huge success.',
    avatar: 'MJ',
    rating: 5,
  },
]

const partners = [
  'Microsoft', 'Google', 'Amazon', 'Meta', 'NVIDIA', 'Unity',
  'Adobe', 'Autodesk', 'Epic Games', 'Intel', 'AMD', 'Qualcomm'
]

export default function Testimonials() {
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

  const itemVariants = {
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
    <section className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Testimonials */}
          <div className="text-center mb-16">
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-5xl font-display font-bold gradient-text mb-6"
            >
              Trusted by Innovators
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            >
              See what our clients say about working with Vixingo Tech
            </motion.p>
          </div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="glass-card p-8 text-center group"
              >
                {/* Avatar */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-6 shadow-glow"
                >
                  {testimonial.avatar}
                </motion.div>

                {/* Rating */}
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-300 italic mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div>
                  <h4 className="font-semibold text-white mb-1">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Partners */}
          <motion.div
            variants={containerVariants}
            className="text-center"
          >
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-semibold text-white mb-8"
            >
              Our Technology Partners
            </motion.h3>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
            >
              {partners.map((partner, index) => (
                <motion.div
                  key={partner}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-card p-6 text-center group cursor-pointer"
                >
                  <div className="text-gray-400 group-hover:text-primary-400 transition-colors font-semibold">
                    {partner}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
