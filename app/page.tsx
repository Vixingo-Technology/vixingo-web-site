import { Suspense, lazy } from 'react'
import LoadingScreen from '@/components/LoadingScreen'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Footer from '@/components/Footer'

// Lazy load all heavy components
const ParticleBackground = lazy(() => import('@/components/ParticleBackground'))
const Features = lazy(() => import('@/components/Features'))
const Industries = lazy(() => import('@/components/Industries'))
const WhyChooseUs = lazy(() => import('@/components/WhyChooseUs'))
const CaseStudies = lazy(() => import('@/components/CaseStudies'))
const Testimonials = lazy(() => import('@/components/Testimonials'))
const CTA = lazy(() => import('@/components/CTA'))
// const ThreeScene = lazy(() => import('@/components/ThreeScene'))
// const PerformanceMonitor = lazy(() => import('@/components/PerformanceMonitor'))

// Loading fallback component
const LoadingFallback = () => (
  <div className="h-screen bg-dark-900 flex items-center justify-center">
    <div className="animate-pulse text-primary-500">Loading...</div>
  </div>
)

export default function Home() {
  return (
    <>
      <LoadingScreen />
      
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>
      
      <Header />
      
      <main>
        <Hero />
        
        {/* 3D scene removed to reduce bundle size */}
        
        <Suspense fallback={<LoadingFallback />}>
          <Features />
        </Suspense>
        
        <Suspense fallback={<LoadingFallback />}>
          <Industries />
        </Suspense>
        
        <Suspense fallback={<LoadingFallback />}>
          <WhyChooseUs />
        </Suspense>
        
        <Suspense fallback={<LoadingFallback />}>
          <CaseStudies />
        </Suspense>
        
        <Suspense fallback={<LoadingFallback />}>
          <Testimonials />
        </Suspense>
        
        <Suspense fallback={<LoadingFallback />}>
          <CTA />
        </Suspense>
      </main>
      
      <Footer />
      
      {/* Performance monitor removed in production build */}
    </>
  )
}
