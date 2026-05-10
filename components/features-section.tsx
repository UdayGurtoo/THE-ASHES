'use client'

import { useRef, useEffect, useState } from 'react'

const features = [
  {
    title: 'Small Batch Baking',
    description: 'Every creation is made in limited quantities to ensure freshness and quality',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="currentColor">
        <circle cx="20" cy="25" r="12" opacity="0.3" />
        <circle cx="15" cy="22" r="3" opacity="0.5" />
        <circle cx="25" cy="22" r="3" opacity="0.5" />
        <circle cx="20" cy="28" r="2.5" opacity="0.5" />
        <path d="M15 13 Q20 5, 25 13" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.6" />
      </svg>
    ),
  },
  {
    title: 'Freshly Handcrafted',
    description: 'Made to order with love and attention to every detail',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="currentColor">
        <path d="M20 5 L22 15 L32 15 L24 22 L27 32 L20 26 L13 32 L16 22 L8 15 L18 15 Z" opacity="0.4" />
        <circle cx="20" cy="20" r="5" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: 'Premium Ingredients',
    description: 'Only the finest ingredients sourced for exceptional taste',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="currentColor">
        <ellipse cx="20" cy="32" rx="14" ry="5" opacity="0.2" />
        <path d="M10 30 L10 15 Q10 10, 20 8 Q30 10, 30 15 L30 30" opacity="0.4" />
        <circle cx="15" cy="18" r="2" opacity="0.5" />
        <circle cx="22" cy="15" r="2.5" opacity="0.5" />
        <circle cx="25" cy="22" r="2" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: 'Custom & Bulk Orders',
    description: 'Special orders for celebrations, events, and gifting',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="currentColor">
        <rect x="8" y="12" width="24" height="20" rx="2" opacity="0.3" />
        <path d="M8 18 L20 24 L32 18" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <path d="M14 8 L14 12 M26 8 L26 12" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.4" />
        <circle cx="20" cy="6" r="3" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: 'Elegant Gifting',
    description: 'Beautiful packaging perfect for sharing joy',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="currentColor">
        <rect x="8" y="16" width="24" height="18" rx="2" opacity="0.3" />
        <rect x="17" y="16" width="6" height="18" opacity="0.2" />
        <path d="M8 16 L20 8 L32 16" opacity="0.4" />
        <path d="M14 16 Q20 10, 26 16" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: 'Homemade Flavours',
    description: 'Nostalgic recipes that taste like comfort and home',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="currentColor">
        <path d="M10 35 L10 20 Q10 10, 20 10 Q30 10, 30 20 L30 35 Z" opacity="0.3" />
        <path d="M12 18 Q20 22, 28 18" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
        <circle cx="20" cy="8" r="3" opacity="0.4" />
        <path d="M17 5 L20 2 L23 5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      </svg>
    ),
  },
]

export function FeaturesSection() {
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
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-wine overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-cream rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      {/* Floral pattern overlay */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23efdfbb' fill-opacity='0.03'%3E%3Cpath d='M30 30c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10c0 5.5-4.5 10-10 10s-10-4.5-10-10c-5.5 0-10-4.5-10-10s4.5-10 10-10c0-5.5 4.5-10 10-10s10 4.5 10 10c5.5 0 10 4.5 10 10'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
              What Makes Us Special
            </span>
            <h2 className="font-[family-name:var(--font-script)] text-5xl sm:text-6xl md:text-7xl text-cream-light mt-4 mb-6">
              Why People Love The Ashes
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
              <svg className="w-6 h-6 text-gold/60" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group relative bg-wine-light/30 backdrop-blur-sm rounded-2xl p-8 border border-gold/10 hover:border-gold/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="mb-6 text-gold group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-cream-light mb-3 tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-cream-light/70 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-gold/20 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
