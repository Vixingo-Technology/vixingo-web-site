'use client'

import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { ChevronDown, Play, ArrowRight } from 'lucide-react'
import { scrollToSection } from '@/lib/utils'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const isInView = useInView(ref, { once: true })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']) // Reduced parallax effect
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6, // Reduced from 1s
        staggerChildren: 0.1, // Reduced from 0.2s
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 }, // Reduced from 50px
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5, // Reduced from 0.8s
        ease: 'easeOut',
      },
    },
  }

  const buttonVariants = {
    hidden: { scale: 0.9, opacity: 0 }, // Reduced scale change
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4, // Reduced from 0.6s
        ease: 'easeOut',
      },
    },
    hover: {
      scale: 1.02, // Reduced hover effect
      transition: {
        duration: 0.15, // Reduced from 0.2s
      },
    },
    tap: {
      scale: 0.98, // Reduced tap effect
    },
  }

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Elements */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Simplified Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/15 rounded-full blur-2xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-purple-500/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-green-500/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />
      </motion.div>

      {/* Simplified Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:100px_100px]" />
      </div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="container-custom text-center relative z-10"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
        >
          <div className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse" />
          <span className="text-sm font-medium text-gray-300">
            Innovative Tech Solutions
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-display font-bold mb-6"
        >
          <span className="gradient-text">Innovating Tomorrow</span>
          <br />
          <span className="text-white">with Vixingo Tech</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
        >
          Cutting-edge technology solutions that drive innovation and transform businesses worldwide
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
                      <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={() => scrollToSection('solutions')}
              className="btn-primary flex items-center justify-center"
            >
              <span>Explore Solutions</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </motion.button>

                      <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={() => scrollToSection('contact')}
              className="btn-secondary flex items-center justify-center"
            >
              <Play className="mr-2 w-5 h-5" />
              <span>Contact Us</span>
            </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
        >
          {[
            { number: '500+', label: 'Projects Delivered' },
            { number: '50+', label: 'Enterprise Clients' },
            { number: '99.9%', label: 'Uptime Guarantee' },
            { number: '24/7', label: 'Global Support' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-gray-400"
          >
            <span className="text-sm mb-2">Scroll to explore</span>
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-10 w-4 h-4 bg-primary-500/30 rounded-full"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-40 right-20 w-3 h-3 bg-purple-500/30 rounded-full"
        />
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-40 left-20 w-2 h-2 bg-green-500/30 rounded-full"
        />
      </div>
    </section>
  )
}
