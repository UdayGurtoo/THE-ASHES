'use client'

import { useEffect, useRef, useState } from 'react'

function FloralDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-8">
      <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <svg className="w-8 h-8 text-wine/60" viewBox="0 0 32 32" fill="currentColor">
        <path d="M16 4C16 4 12 8 12 12C12 14.5 13.5 16 16 16C18.5 16 20 14.5 20 12C20 8 16 4 16 4Z" opacity="0.6" />
        <path d="M16 28C16 28 20 24 20 20C20 17.5 18.5 16 16 16C13.5 16 12 17.5 12 20C12 24 16 28 16 28Z" opacity="0.6" />
        <path d="M4 16C4 16 8 12 12 12C14.5 12 16 13.5 16 16C16 18.5 14.5 20 12 20C8 20 4 16 4 16Z" opacity="0.6" />
        <path d="M28 16C28 16 24 20 20 20C17.5 20 16 18.5 16 16C16 13.5 17.5 12 20 12C24 12 28 16 28 16Z" opacity="0.6" />
        <circle cx="16" cy="16" r="3" />
      </svg>
      <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
    </div>
  )
}

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-8 sm:py-12 min-h-[90vh] flex items-center bg-cream-light overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-light/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />

      {/* Floral corner SVG */}
      <svg className="absolute top-0 right-0 w-40 h-40 text-wine/10" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
        <path d="M100 0 Q75 25, 50 50" />
        <path d="M100 30 Q85 45, 70 60" />
        <circle cx="80" cy="20" r="4" fill="currentColor" opacity="0.3" />
        <circle cx="90" cy="35" r="2" fill="currentColor" opacity="0.2" />
      </svg>

      <div className="max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-6">
            <span className="text-wine/60 text-[10px] sm:text-xs tracking-[0.3em] uppercase font-medium">
              Our Story
            </span>
            <h2 className="font-[family-name:var(--font-script)] text-3xl sm:text-4xl md:text-5xl text-wine mt-2 mb-2">
              About The Ashes
            </h2>
            <FloralDivider />
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-4 lg:gap-8 items-center">
            {/* Image Side */}
            <div className="relative max-w-[20rem] sm:max-w-sm lg:max-w-md mx-auto lg:mx-0 w-full">
              <div className="relative rounded-[1.5rem] overflow-hidden shadow-2xl">
                <div className="relative">
                  <img 
                    src="/images/about.jpeg" 
                    alt="Artisan baking process at The Ashes" 
                    className="w-full h-auto max-h-[40vh] sm:max-h-[50vh] lg:max-h-[55vh] object-contain"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wine/20 to-transparent pointer-events-none" />
                </div>
                {/* Decorative frame */}
                <div className="absolute inset-4 border border-gold/30 rounded-[1.5rem] pointer-events-none" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-wine text-cream-light px-6 py-4 rounded-full shadow-xl z-10">
                <span className="font-[family-name:var(--font-script)] text-xl">Est. 2025</span>
              </div>
            </div>

            {/* Text Side */}
            <div className="lg:pl-8">
              <div className="relative">
                <span className="absolute -top-6 -left-4 text-5xl sm:text-6xl text-wine/10 font-serif">&ldquo;</span>
                
                <p className="text-foreground/80 text-xs sm:text-sm lg:text-base leading-relaxed mb-4 italic">
                  The Ashes began as a passion for creating desserts that feel comforting, familiar, and deeply personal.
                </p>
                
                <p className="text-foreground/70 text-[10px] sm:text-xs lg:text-sm leading-relaxed mb-4">
                  Every bake is handcrafted in small batches using quality ingredients, inspired by slow baking, warm kitchens, and nostalgic flavours shared with loved ones.
                </p>
                
                <p className="text-foreground/70 text-[10px] sm:text-xs lg:text-sm leading-relaxed mb-6">
                  From rich cookies to delicate cakes, every creation is made to feel homemade yet luxurious.
                </p>

                {/* Signature-style divider */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-px bg-gold" />
                  <span className="font-[family-name:var(--font-script)] text-wine text-2xl">Delhi NCR</span>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Small Batch',
                    'Premium Ingredients',
                    'Handcrafted',
                    'Made Fresh',
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-wine" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-foreground/70 text-sm tracking-wide">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
