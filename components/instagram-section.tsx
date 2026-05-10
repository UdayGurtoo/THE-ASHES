'use client'

import { useRef, useEffect, useState } from 'react'
import { Instagram } from 'lucide-react'
import Link from 'next/link'

const instagramPosts = [
  { id: 1, category: 'cookies', image: '/images/Nutella Centered.jpeg' },
  { id: 2, category: 'cake', image: '/images/Cafe noir cake.jpeg' },
  { id: 3, category: 'tiramisu', image: '/images/Tiramisu.jpeg' },
  { id: 4, category: 'muffins', image: '/images/banana chocochip muffin.jpeg' },
  { id: 5, category: 'packaging', image: '/images/travel cakes.jpeg' },
  { id: 6, category: 'process', image: '/images/Classic Madeleine.jpeg' },
]

export function InstagramSection() {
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
      className="relative py-24 sm:py-32 bg-cream-light overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-wine/60 text-sm tracking-[0.3em] uppercase font-medium">
              Follow Our Journey
            </span>
            <h2 className="font-[family-name:var(--font-script)] text-5xl sm:text-6xl md:text-7xl text-wine mt-4 mb-4">
              Instagram
            </h2>
            <Link
              href="https://www.instagram.com/the__ashes__?igsh=MWlhZG9rbWJqM2o2eQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-wine/70 hover:text-wine transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span className="text-lg">@the-_ashes</span>
            </Link>
          </div>

          {/* Instagram Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((post, index) => (
              <Link
                key={post.id}
                href="https://www.instagram.com/the__ashes__?igsh=MWlhZG9rbWJqM2o2eQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-xl overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <img 
                  src={post.image} 
                  alt={`The Ashes ${post.category}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-wine/0 group-hover:bg-wine/70 transition-all duration-300 flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-cream-light opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300" />
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-10">
            <Link
              href="https://www.instagram.com/the__ashes__?igsh=MWlhZG9rbWJqM2o2eQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-wine text-cream-light rounded-full font-medium tracking-wider uppercase text-sm hover:bg-wine-light transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              <Instagram className="w-5 h-5" />
              Follow Us on Instagram
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
