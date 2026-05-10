'use client'

import { useState, useRef, useEffect } from 'react'
import { useCart } from '@/lib/cart-context'

const categories = [
  { id: 'cookies', name: 'Cookies', icon: '🍪' },
  { id: 'muffins', name: 'Muffins', icon: '🧁' },
  { id: 'cakes', name: 'Cakes', icon: '🎂' },
  { id: 'travel-cakes', name: 'Travel Cakes', icon: '🍰' },
  { id: 'tiramisu', name: 'Tiramisu', icon: '☕' },
  { id: 'madeleines', name: 'Madeleines', icon: '🥮' },
]

interface MenuItem {
  name: string
  description: string
  price: string
  image?: string
}

const menuItems: Record<string, MenuItem[]> = {
  cookies: [
    { name: 'Nutella Centered', description: 'Rich chocolate cookie with a gooey Nutella heart', price: '₹420/5pcs', image: '/images/Nutella Centered.jpeg' },
    { name: 'Peanut Butter Cookie', description: 'Soft and chewy with premium roasted peanut butter', price: '₹380/5pcs', image: '/images/Peanut butter cookies.jpeg' },
    { name: 'Chocochip Cookie', description: 'Timeless favourite with Belgian chocolate chips', price: '₹360/5pcs', image: '/images/Chocochip cookies.jpeg' },
    { name: 'Cookie & Cream', description: 'Classic vanilla cookie loaded with Oreo crumbles', price: '₹370/5pcs', image: '/images/Cookie and cream .jpeg' },
  ],
  'travel-cakes': [
    { name: 'Vanilla Hot Milk Tea Cake', description: 'Old-fashioned vanilla cake, moist and tender', price: '₹299/500gm', image: '/images/Vanilla hot milk tea cake.jpeg' },
    { name: 'Banana Chocochip', description: 'Dense banana loaf with chocolate chips', price: '₹319/500gm', image: '/images/Banana chocochip.jpeg' },
    { name: 'Lemon Drizzle', description: 'Zesty lemon cake with sweet citrus glaze', price: '₹309/500gm', image: '/images/Lemon drizzle.jpeg' },
    
    { name: 'Travel Tea Cake', description: 'A moist spiced carrot cake with nuts and dried fruits, perfect for travel.', price: '₹339/500gm', image: '/images/carrot tea cake.jpeg' },
  ],
  cakes: [
    { name: 'Cafe Noir Cake', description: 'Intense coffee cake with espresso buttercream', price: '₹729/750gm', image: '/images/Cafe noir cake.jpeg' },
    { name: 'Chocolate Fudge Cake', description: 'Decadent chocolate layers with rich fudge frosting', price: '₹1049/750gm', image: '/images/Chocolate fudge cake.jpeg' },
    { name: 'Vanilla Caramel', description: 'Delicate vanilla sponge with salted caramel drizzle', price: '₹889/750gm',image: '/images/vanilla caramel.jpeg' },
    
  ],
  madeleines: [
    { name: 'Chocolate Madeleine', description: 'Rich and buttery chocolate madeleines with a soft, moist crumb and deep cocoa flavor.', price: '₹335/9pcs', image: '/images/Chocolate madeleine.jpeg' },
    { name: 'Classic Madeleine', description: 'French shell-shaped butter cakes with vanilla', price: '₹315/9pcs', image: '/images/Classic Madeleine.jpeg' },
    { name: 'Lemon Madeleine', description: 'Delicate madeleines with fresh lemon zest', price: '₹315/9pcs', image: '/images/Lemon madeleine.jpeg' },
  ],
  muffins: [
    { name: 'Java Banana Chocochip Muffins', description: 'Coffee-infused banana muffin for coffee lovers', price: '₹429/6pcs', image: '/images/Java banana chocochip muffins.jpeg' },
    { name: 'Peanut Butter Banana Muffins', description: 'Soft and moist muffins with a rich nutty flavor and a perfectly fluffy texture.', price: '₹469/6pcs', image: '/images/Peanut butter banana muffins.jpeg' },
    { name: 'Banana Chocochip Muffins', description: 'Soft, moist muffin with the natural sweetness and rich flavor of ripe bananas.', price: '₹389/6pcs', image: 'images/banana chocochip muffin.jpeg' }
  ],
  tiramisu: [
    { name: 'Tiramisu', description: 'A rich Italian dessert layered with coffee-soaked Savoiardi biscuits, creamy mascarpone, and a hint of kalhua.', price: '₹799/450gm', image: '/images/Tiramisu.jpeg' },
  ],
}

function MenuCard({ item, index, category }: { item: MenuItem; index: number; category: string }) {
  const { addToCart } = useCart()

  // Map categories to images
  const categoryImages: Record<string, string> = {
    cookies: '/images/cookies.jpg',
    muffins: '/images/cookies.jpg',
    cakes: '/images/cake.jpg',
    'travel-cakes': '/images/cake.jpg',
    tiramisu: '/images/tiramisu.jpg',
    madeleines: '/images/cookies.jpg',
  }

  return (
    <div
      className="group relative bg-cream-light rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="aspect-square relative overflow-hidden bg-white">
        <img 
          src={item.image || categoryImages[category] || '/images/cookies.jpg'} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wine/20 to-transparent" />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-wine/0 group-hover:bg-wine/10 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-semibold text-lg text-foreground group-hover:text-wine transition-colors">
            {item.name}
          </h3>
          <span className="text-wine font-bold text-lg whitespace-nowrap">{item.price}</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.description}</p>
        <button 
          onClick={() => addToCart({ name: item.name, price: item.price, image: item.image || categoryImages[category] })}
          className="w-full py-3 bg-wine text-cream-light rounded-full text-sm font-medium tracking-wider uppercase hover:bg-wine-light transition-colors duration-300"
        >
          Add to Cart
        </button>
      </div>

      {/* Decorative corner */}
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/30 rounded-tr-lg" />
    </div>
  )
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('cookies')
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
      id="menu"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-cream overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 right-20 w-40 h-40 border border-gold/20 rounded-full" />
      <div className="absolute bottom-40 left-10 w-24 h-24 border border-wine/10 rounded-full" />
      
      {/* Vintage frame corners */}
      <svg className="absolute top-8 left-8 w-24 h-24 text-wine/10" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0 25 L0 5 Q0 0, 5 0 L25 0" />
      </svg>
      <svg className="absolute top-8 right-8 w-24 h-24 text-wine/10" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M25 0 L45 0 Q50 0, 50 5 L50 25" />
      </svg>
      <svg className="absolute bottom-8 left-8 w-24 h-24 text-wine/10" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0 25 L0 45 Q0 50, 5 50 L25 50" />
      </svg>
      <svg className="absolute bottom-8 right-8 w-24 h-24 text-wine/10" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M25 50 L45 50 Q50 50, 50 45 L50 25" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-wine/60 text-sm tracking-[0.3em] uppercase font-medium">
              Our Offerings
            </span>
            <h2 className="font-[family-name:var(--font-script)] text-5xl sm:text-6xl md:text-7xl text-wine mt-4 mb-6">
              The Menu
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <svg className="w-6 h-6 text-wine/40" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L13.09 8.26L19 6L14.74 10.91L21 12L14.74 13.09L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 13.09L3 12L9.26 10.91L5 6L10.91 8.26L12 2Z" />
              </svg>
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-wine text-cream-light shadow-lg scale-105'
                    : 'bg-cream-light text-foreground/70 hover:bg-yellow-light hover:text-wine border border-gold/20'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {menuItems[activeCategory]?.map((item, index) => (
              <MenuCard key={item.name} item={item} index={index} category={activeCategory} />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <p className="text-muted-foreground text-lg mb-6">
              Custom orders available for special occasions
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-wine text-cream-light rounded-full font-medium tracking-wider uppercase text-sm hover:bg-wine-light transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              <span>Request Custom Order</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
