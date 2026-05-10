'use client'

import Link from 'next/link'
import { Instagram, Mail, Phone, Heart } from 'lucide-react'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
]

const deliveryAreas = [
  'Anand Vihar',
  'Dilshad Garden',
  'Indirapuram',
  'Mayur Vihar',
  'Patparganj',
  'Sahibabad',
  'Vaishali',
]

export function Footer() {
  return (
    <footer className="relative bg-wine text-cream-light overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Floral decoration */}
      <svg className="absolute top-0 right-0 w-48 h-48 text-wine-light/10" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
        <path d="M100 0 Q75 25, 50 50" />
        <path d="M100 30 Q85 45, 70 60" />
        <circle cx="80" cy="20" r="8" fill="currentColor" opacity="0.1" />
        <circle cx="90" cy="35" r="5" fill="currentColor" opacity="0.1" />
        <path d="M60 0 Q70 20, 80 40" />
      </svg>
      <svg className="absolute bottom-0 left-0 w-48 h-48 text-wine-light/10 transform rotate-180" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
        <path d="M100 0 Q75 25, 50 50" />
        <path d="M100 30 Q85 45, 70 60" />
        <circle cx="80" cy="20" r="8" fill="currentColor" opacity="0.1" />
        <circle cx="90" cy="35" r="5" fill="currentColor" opacity="0.1" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="#home" className="inline-block mb-6">
              <h3 className="font-[family-name:var(--font-script)] text-4xl text-cream-light">
                The Ashes
              </h3>
              <p className="text-gold text-sm tracking-wider italic">Sweetly Burnt</p>
            </Link>
            <p className="text-cream-light/70 text-sm leading-relaxed mb-6">
              Handcrafted desserts made with warmth, nostalgia, and comfort. Every bake tells a story of love and passion.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/the__ashes__?igsh=MWlhZG9rbWJqM2o2eQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-wine-light/30 rounded-full flex items-center justify-center hover:bg-gold hover:text-wine transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:theashes2025@gmail.com"
                className="w-10 h-10 bg-wine-light/30 rounded-full flex items-center justify-center hover:bg-gold hover:text-wine transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="tel:+917827169498"
                className="w-10 h-10 bg-wine-light/30 rounded-full flex items-center justify-center hover:bg-gold hover:text-wine transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream-light/70 hover:text-gold transition-colors text-sm tracking-wide flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-gold/50 rounded-full group-hover:w-2 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-6 tracking-wide">Delivery Areas</h4>
            <ul className="space-y-3">
              {deliveryAreas.map((area) => (
                <li key={area} className="text-cream-light/70 text-sm tracking-wide flex items-center gap-2">
                  <span className="w-1 h-1 bg-gold/50 rounded-full" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 tracking-wide">Contact</h4>
            <div className="space-y-4">
              <a
                href="tel:+917827169498"
                className="flex items-center gap-3 text-cream-light/70 hover:text-gold transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +91 78271 69498
              </a>
              <a
                href="mailto:theashes2025@gmail.com"
                className="flex items-center gap-3 text-cream-light/70 hover:text-gold transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                theashes2025@gmail.com
              </a>
              <a
                href="https://www.instagram.com/the__ashes__?igsh=MWlhZG9rbWJqM2o2eQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream-light/70 hover:text-gold transition-colors text-sm"
              >
                <Instagram className="w-4 h-4" />
                @the-_ashes
              </a>
            </div>

            <div className="mt-8 p-4 bg-wine-light/20 rounded-xl border border-gold/10">
              <p className="text-sm text-cream-light/80">
                <span className="text-gold">Delhi NCR</span>
                <br />
                <span className="text-cream-light/60 text-xs">ESTD. 2025</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-wine-light/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream-light/60 text-sm flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-gold fill-gold" /> by The Ashes
            </p>
            <p className="text-cream-light/60 text-sm">
              © {new Date().getFullYear()} The Ashes. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
