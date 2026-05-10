'use client'

import { useRef, useEffect, useState } from 'react'

const quotes = [
  {
    text: 'Baked slowly, served warmly.',
    author: 'From Our Kitchen',
  },
  {
    text: 'Comfort in every bite.',
    author: 'The Ashes Promise',
  },
  {
    text: 'Sweetly burnt, lovingly made.',
    author: 'Our Philosophy',
  },
]

export function QuotesSection() {
  const [currentQuote, setCurrentQuote] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-yellow-light overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-wine/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-wine/20 to-transparent" />

      {/* Floral decorations */}
      <svg className="absolute top-8 left-8 w-32 h-32 text-wine/10" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="30" cy="30" r="20" />
        <circle cx="50" cy="40" r="15" />
        <circle cx="40" cy="55" r="12" />
        <path d="M30 50 Q40 70, 60 80" />
      </svg>
      <svg className="absolute bottom-8 right-8 w-32 h-32 text-wine/10 transform rotate-180" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="30" cy="30" r="20" />
        <circle cx="50" cy="40" r="15" />
        <circle cx="40" cy="55" r="12" />
        <path d="M30 50 Q40 70, 60 80" />
      </svg>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <span className="text-wine/60 text-sm tracking-[0.3em] uppercase font-medium">
            From Our Kitchen
          </span>

          {/* Quote carousel */}
          <div className="relative mt-8 min-h-[200px] flex items-center justify-center">
            {quotes.map((quote, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ${
                  index === currentQuote
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                <blockquote className="relative">
                  {/* Quote marks */}
                  <span className="absolute -top-12 -left-8 text-8xl text-wine/10 font-serif">
                    &ldquo;
                  </span>
                  <span className="absolute -bottom-8 -right-8 text-8xl text-wine/10 font-serif">
                    &rdquo;
                  </span>
                  
                  <p className="font-[family-name:var(--font-script)] text-4xl sm:text-5xl md:text-6xl text-wine leading-tight">
                    {quote.text}
                  </p>
                </blockquote>
                
                <div className="flex items-center gap-3 mt-8">
                  <div className="w-12 h-px bg-wine/30" />
                  <cite className="text-wine/70 text-sm tracking-wider not-italic uppercase">
                    {quote.author}
                  </cite>
                  <div className="w-12 h-px bg-wine/30" />
                </div>
              </div>
            ))}
          </div>

          {/* Quote indicators */}
          <div className="flex items-center justify-center gap-3 mt-12">
            {quotes.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuote(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentQuote
                    ? 'bg-wine w-8'
                    : 'bg-wine/30 hover:bg-wine/50'
                }`}
                aria-label={`Go to quote ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
