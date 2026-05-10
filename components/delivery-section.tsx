'use client'

import { useRef, useEffect, useState } from 'react'
import { Clock, MapPin, CreditCard, Truck } from 'lucide-react'

const deliveryAreas = [
  'Anand Vihar',
  'Dilshad Garden',
  'Indirapuram',
  'Mayur Vihar Phase 1',
  'Mayur Vihar Phase 2',
  'Patparganj',
  'Sahibabad',
  'Vaishali',
]

const orderInfo = [
  {
    icon: Clock,
    title: 'Advance Notice',
    details: ['24 hours for cookies, muffins & madeleines', '48 hours for cakes & tiramisu'],
  },
  {
    icon: CreditCard,
    title: 'Payment',
    details: ['UPI payment on order confirmation', 'Cash On Delivery'],
  },
  {
    icon: Truck,
    title: 'Delivery Timing',
    details: ['Weekdays: 7 PM onwards', 'Weekends: 11 AM onwards'],
  },
]

export function DeliverySection() {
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
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="absolute top-20 right-20 w-32 h-32 border border-wine/10 rounded-full opacity-50" />
      <div className="absolute bottom-20 left-20 w-48 h-48 border border-gold/10 rounded-full opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-wine/60 text-sm tracking-[0.3em] uppercase font-medium">
              How It Works
            </span>
            <h2 className="font-[family-name:var(--font-script)] text-5xl sm:text-6xl md:text-7xl text-wine mt-4 mb-6">
              Ordering & Delivery
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <MapPin className="w-5 h-5 text-wine/50" />
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Order Information */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground mb-8 tracking-wide">
                Order Information
              </h3>
              
              {orderInfo.map((info, index) => (
                <div
                  key={info.title}
                  className="group flex gap-6 p-6 bg-cream rounded-2xl border border-gold/20 hover:border-gold/40 hover:shadow-lg transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-wine rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <info.icon className="w-6 h-6 text-cream-light" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">{info.title}</h4>
                    <ul className="space-y-1">
                      {info.details.map((detail, i) => (
                        <li key={i} className="text-muted-foreground text-sm flex items-center gap-2">
                          <span className="w-1 h-1 bg-wine/40 rounded-full" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery Areas */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-8 tracking-wide">
                Delivery Areas
              </h3>
              
              <div className="relative bg-cream rounded-2xl p-8 border border-gold/20">
                {/* Decorative map illustration */}
                <div className="absolute top-4 right-4 w-24 h-24 opacity-10">
                  <svg viewBox="0 0 100 100" fill="currentColor" className="text-wine">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" />
                    <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="5" fill="currentColor" />
                    <path d="M50 5 L50 95 M5 50 L95 50" stroke="currentColor" strokeWidth="0.5" />
                  </svg>
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-wine rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-cream-light" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Delhi NCR</p>
                    <p className="text-sm text-muted-foreground">Currently serving</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {deliveryAreas.map((area, index) => (
                    <div
                      key={area}
                      className="flex items-center gap-2 py-2 px-3 bg-yellow-light/50 rounded-lg border border-gold/20"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <span className="w-2 h-2 bg-wine rounded-full flex-shrink-0" />
                      <span className="text-sm text-foreground/80">{area}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-sm text-muted-foreground text-center italic">
                  Can&apos;t find your area? Contact us for special arrangements!
                </p>
              </div>

              {/* Quick contact */}
              <div className="mt-6 p-6 bg-wine rounded-2xl text-cream-light">
                <p className="font-[family-name:var(--font-script)] text-2xl mb-2">Ready to order?</p>
                <p className="text-cream-light/80 text-sm mb-4">
                  Reach out via WhatsApp or Instagram for quick responses
                </p>
                <a
                  href="https://wa.me/917827169498?text=Hi,%20I%20would%20like%20to%20buy%20your%20products,%20what's%20in%20the%20menu%20today"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cream-light text-wine rounded-full font-medium text-sm hover:bg-yellow-light transition-colors duration-300"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  +91 78271 69498
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
