'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

// Floating flour particles
function FlourParticle({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="absolute w-1 h-1 bg-wine/10 rounded-full animate-float"
      style={style}
    />
  )
}

// Hand-drawn floral SVG decoration
function FloralDecoration({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.8">
      {/* Main vine */}
      <path d="M10 90 Q30 70, 40 50 Q50 30, 70 20 Q85 15, 95 10" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M25 75 Q20 65, 30 60 Q35 70, 25 75" fill="currentColor" opacity="0.3" />
      <path d="M45 45 Q38 38, 48 32 Q55 40, 45 45" fill="currentColor" opacity="0.3" />
      <path d="M65 25 Q58 20, 68 15 Q73 22, 65 25" fill="currentColor" opacity="0.3" />
      {/* Small flowers */}
      <circle cx="35" cy="58" r="3" fill="currentColor" opacity="0.4" />
      <circle cx="55" cy="35" r="2.5" fill="currentColor" opacity="0.4" />
      <circle cx="80" cy="18" r="2" fill="currentColor" opacity="0.4" />
      {/* Dots for berries */}
      <circle cx="22" cy="78" r="1.5" fill="currentColor" opacity="0.5" />
      <circle cx="28" cy="72" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="42" cy="48" r="1.5" fill="currentColor" opacity="0.5" />
    </svg>
  )
}

// Hand-drawn oval frame
function OvalFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Hand-drawn oval border effect */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500" fill="none" preserveAspectRatio="none">
        <ellipse 
          cx="200" cy="250" rx="190" ry="240" 
          stroke="currentColor" 
          strokeWidth="1" 
          className="text-wine/20"
          strokeDasharray="4 2"
        />
        <ellipse 
          cx="200" cy="250" rx="180" ry="230" 
          stroke="currentColor" 
          strokeWidth="0.5" 
          className="text-wine/10"
        />
      </svg>
      {children}
    </div>
  )
}

export function HeroSection() {
  const [particles, setParticles] = useState<{ id: number; left: number; top: number; delay: number }[]>([])

  useEffect(() => {
    const newParticles = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Interface.jpeg"
          alt="Bakery Interface"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-yellow-light/20" />
      </div>

      {/* Flour particles */}
      {particles.map((p) => (
        <FlourParticle
          key={p.id}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* Floral corner decorations */}
      <FloralDecoration className="absolute top-8 left-8 w-24 h-24 sm:w-32 sm:h-32 text-wine/10 transform rotate-0" />
      <FloralDecoration className="absolute top-8 right-8 w-24 h-24 sm:w-32 sm:h-32 text-wine/10 transform scale-x-[-1]" />
      <FloralDecoration className="absolute bottom-8 left-8 w-24 h-24 sm:w-32 sm:h-32 text-wine/10 transform scale-y-[-1]" />
      <FloralDecoration className="absolute bottom-8 right-8 w-24 h-24 sm:w-32 sm:h-32 text-wine/10 transform scale-[-1]" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 flex flex-col items-center justify-center text-center mt-12 sm:mt-16">
        <div className="mb-6 flex justify-center">
          <div className="w-32 sm:w-48 md:w-56 relative drop-shadow-2xl">
            <img 
              src="/images/Logo.png" 
              alt="The Ashes Logo" 
              className="w-full h-auto object-contain"
            />
            {/* Offer Badge */}
            <div className="absolute -top-2 -right-8 sm:-top-4 sm:-right-12 z-20 animate-float">
              <div className="bg-yellow-light/90 border border-wine/30 rounded-full w-14 h-14 sm:w-16 sm:h-16 flex flex-col items-center justify-center shadow-md">
                <span className="text-wine font-bold text-xs sm:text-sm">15%</span>
                <span className="text-wine text-[9px] sm:text-[10px] font-medium">OFF</span>
                <span className="text-wine/60 text-[7px] sm:text-[8px]">First Order</span>
              </div>
            </div>
          </div>
        </div>
        
        <p className="text-[#f7e6a9] text-lg sm:text-xl md:text-2xl max-w-xl mx-auto mb-8 leading-relaxed font-extrabold tracking-wide bg-cream-light/[0.08] px-5 py-2 rounded-2xl backdrop-blur-[2px] border border-white/10 [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_2px_14px_rgba(0,0,0,0.6)]">
          Handcrafted sweetness, warmth, and comfort.
        </p>

        <div className="flex w-full justify-center">
          <Link
            href="#menu"
            className="px-10 py-3 bg-wine text-[#f7e6a9] font-medium tracking-widest uppercase text-xs sm:text-sm rounded-full transition-all duration-300 hover:bg-wine-light hover:shadow-lg hover:scale-105"
          >
            Order Now
          </Link>
        </div>
      </div>

      {/* Additional decorative elements */}
      <svg className="absolute top-1/4 left-4 w-16 h-16 text-wine/5" viewBox="0 0 50 50" fill="currentColor">
        <circle cx="25" cy="25" r="2" />
        <circle cx="25" cy="15" r="1.5" />
        <circle cx="25" cy="35" r="1.5" />
        <circle cx="15" cy="25" r="1.5" />
        <circle cx="35" cy="25" r="1.5" />
      </svg>
      <svg className="absolute bottom-1/4 right-4 w-16 h-16 text-wine/5" viewBox="0 0 50 50" fill="currentColor">
        <circle cx="25" cy="25" r="2" />
        <circle cx="25" cy="15" r="1.5" />
        <circle cx="25" cy="35" r="1.5" />
        <circle cx="15" cy="25" r="1.5" />
        <circle cx="35" cy="25" r="1.5" />
      </svg>
    </section>
  )
}
