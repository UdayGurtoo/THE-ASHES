'use client'

import { useRef, useEffect, useState } from 'react'

const galleryItems = [
  { id: 1, title: '', category: 'cookies', span: 'col-span-1 row-span-1' },
  { id: 2, title: '', category: 'tiramisu', span: 'col-span-1 row-span-2' },
  { id: 3, title: '', category: 'cakes', span: 'col-span-1 row-span-1' },
  { id: 4, title: '', category: 'muffins', span: 'col-span-1 row-span-1' },
  { id: 5, title: '', category: 'packaging', span: 'col-span-1 row-span-1' },
  { id: 6, title: '', category: 'process', span: 'col-span-2 row-span-2' },
  { id: 7, title: '', category: 'madeleines', span: 'col-span-1 row-span-1' },
  { id: 8, title: '', category: 'travel-cakes', span: 'col-span-1 row-span-1' },
]

function GalleryItem({ item, index }: { item: typeof galleryItems[0]; index: number }) {
  // Map categories to images
  const categoryImages: Record<string, string> = {
    cookies: '/images/1.jpeg',
    tiramisu: '/images/2.jpeg',
    cakes: '/images/3.jpeg',
    muffins: '/images/Chocolate fudge cake.jpeg',
    packaging: '/images/5.jpeg',
    process: '/images/Baking process .jpeg',
    madeleines: '/images/6.jpeg',
    'travel-cakes': '/images/7.jpeg',
  }

  return (
    <div
      className={`relative ${item.span} overflow-hidden rounded-2xl`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image background */}
      <img 
        src={categoryImages[item.category] || '/images/cookies.jpg'} 
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="text-center">
          <h3 className="font-[family-name:var(--font-script)] text-2xl text-wine">
            {item.title}
          </h3>
        </div>
      </div>
    </div>
  )
}

export function GallerySection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-cream overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-wine/5 rounded-full" />
      <div className="absolute bottom-40 right-10 w-48 h-48 border border-gold/10 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-wine/60 text-sm tracking-[0.3em] uppercase font-medium">
              Visual Journey
            </span>
            <h2 className="font-[family-name:var(--font-script)] text-5xl sm:text-6xl md:text-7xl text-wine mt-4 mb-6">
              Our Gallery
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <svg className="w-6 h-6 text-wine/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            </div>
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
            {galleryItems.map((item, index) => (
              <GalleryItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
