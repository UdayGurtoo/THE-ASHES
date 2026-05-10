'use client'

import { useRef, useEffect, useState } from 'react'
import { Phone, Mail, Instagram, Send } from 'lucide-react'

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    orderType: 'inquiry',
    message: '',
  })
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      orderType: 'inquiry',
      message: '',
    })
    alert('Thank you for your message! We will get back to you soon.')
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-cream overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute top-20 right-10 w-40 h-40 border border-wine/5 rounded-full" />
      <div className="absolute bottom-40 left-10 w-32 h-32 border border-gold/10 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-wine/60 text-sm tracking-[0.3em] uppercase font-medium">
              Get in Touch
            </span>
            <h2 className="font-[family-name:var(--font-script)] text-5xl sm:text-6xl md:text-7xl text-wine mt-4 mb-6">
              Contact Us
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <Send className="w-5 h-5 text-wine/40" />
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-8 tracking-wide">
                Reach Out to Us
              </h3>

              <div className="space-y-6 mb-10">
                {/* Phone */}
                <a
                  href="https://wa.me/917827169498?text=Hi,%20I%20would%20like%20to%20buy%20your%20products,%20what's%20in%20the%20menu%20today"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-5 bg-cream-light rounded-2xl border border-gold/20 hover:border-wine/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-wine rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-5 h-5 text-cream-light" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Call or WhatsApp</p>
                    <p className="font-semibold text-foreground">+91 78271 69498</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:theashes2025@gmail.com"
                  className="group flex items-center gap-4 p-5 bg-cream-light rounded-2xl border border-gold/20 hover:border-wine/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-wine rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-5 h-5 text-cream-light" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email Us</p>
                    <p className="font-semibold text-foreground">theashes2025@gmail.com</p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/the__ashes__?igsh=MWlhZG9rbWJqM2o2eQ%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-5 bg-cream-light rounded-2xl border border-gold/20 hover:border-wine/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-wine rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Instagram className="w-5 h-5 text-cream-light" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Follow on Instagram</p>
                    <p className="font-semibold text-foreground">@the-_ashes</p>
                  </div>
                </a>
              </div>

              {/* Quick message */}
              <div className="p-6 bg-yellow-light rounded-2xl border border-gold/30">
                <p className="font-[family-name:var(--font-script)] text-2xl text-wine mb-3">
                  Custom Orders Welcome
                </p>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Planning a celebration? Need bulk orders for an event? We&apos;d love to create something special for you. Reach out and let&apos;s discuss your requirements!
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-8 tracking-wide">
                Send Us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground/70 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-5 py-4 bg-cream-light border border-gold/30 rounded-xl focus:border-wine focus:ring-1 focus:ring-wine/20 outline-none transition-colors text-foreground placeholder:text-foreground/40"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground/70 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-5 py-4 bg-cream-light border border-gold/30 rounded-xl focus:border-wine focus:ring-1 focus:ring-wine/20 outline-none transition-colors text-foreground placeholder:text-foreground/40"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground/70 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-5 py-4 bg-cream-light border border-gold/30 rounded-xl focus:border-wine focus:ring-1 focus:ring-wine/20 outline-none transition-colors text-foreground placeholder:text-foreground/40"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                {/* Order Type */}
                <div>
                  <label htmlFor="orderType" className="block text-sm font-medium text-foreground/70 mb-2">
                    Order Type
                  </label>
                  <select
                    id="orderType"
                    value={formData.orderType}
                    onChange={(e) => setFormData({ ...formData, orderType: e.target.value })}
                    className="w-full px-5 py-4 bg-cream-light border border-gold/30 rounded-xl focus:border-wine focus:ring-1 focus:ring-wine/20 outline-none transition-colors text-foreground"
                  >
                    <option value="inquiry">General Inquiry</option>
                    <option value="regular">Regular Order</option>
                    <option value="custom">Custom Order</option>
                    <option value="bulk">Bulk Order</option>
                    <option value="event">Event Catering</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground/70 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-5 py-4 bg-cream-light border border-gold/30 rounded-xl focus:border-wine focus:ring-1 focus:ring-wine/20 outline-none transition-colors text-foreground placeholder:text-foreground/40 resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 bg-wine text-cream-light rounded-full font-medium tracking-wider uppercase text-sm hover:bg-wine-light transition-colors duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
