import type { Metadata } from 'next'
import { Inter, Orbitron } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
  fallback: ['system-ui', 'sans-serif'],
})

const orbitron = Orbitron({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-orbitron',
  preload: true,
  fallback: ['monospace'],
})

export const metadata: Metadata = {
  title: 'Vixingo Tech - Innovating Tomorrow with Technology Solutions',
  description: 'Leading provider of innovative technology solutions, AI-powered platforms, and digital transformation services. Future-ready innovation for enterprise growth.',
  keywords: [
    'technology solutions',
    'AI & machine learning',
    'digital transformation',
    'cloud solutions',
    'cybersecurity',
    'data analytics',
    'IoT solutions',
    'enterprise software',
    'business innovation'
  ],
  authors: [{ name: 'Vixingo Tech' }],
  creator: 'Vixingo Tech',
  publisher: 'Vixingo Tech',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://vixingotech.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Vixingo Tech - Innovating Tomorrow with Technology Solutions',
    description: 'Leading provider of innovative technology solutions, AI-powered platforms, and digital transformation services.',
    url: 'https://vixingotech.com',
    siteName: 'Vixingo Tech',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Vixingo Tech - Technology Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vixingo Tech - Innovating Tomorrow with Technology Solutions',
    description: 'Leading provider of innovative technology solutions, AI-powered platforms, and digital transformation services.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#00d4ff" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        
        {/* Preload critical resources */}
        <link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/orbitron-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        
        {/* Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    })
                    .catch(function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />
      </head>
      <body className="antialiased bg-gradient-dark text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
