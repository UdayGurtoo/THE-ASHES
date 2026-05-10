'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Instagram } from 'lucide-react'
import Link from 'next/link'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-cream-light/55 backdrop-blur-md shadow-md py-3 border-b border-wine/[0.06]'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="w-full px-4 sm:px-8 md:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className={`flex items-center group transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <img 
              src="/images/Logo.png" 
              alt="The Ashes Logo" 
              className="h-12 sm:h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-all text-[15px] tracking-wider uppercase font-extrabold ${
                  isScrolled
                    ? 'text-wine-dark hover:text-wine'
                    : 'text-[#f7e6a9] hover:text-cream-light [text-shadow:0_1px_2px_rgba(0,0,0,0.85),0_2px_12px_rgba(0,0,0,0.55)] bg-cream-light/[0.06] px-3 py-1 rounded-full backdrop-blur-[2px] border border-white/15'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="https://www.instagram.com/the__ashes__?igsh=MWlhZG9rbWJqM2o2eQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`transition-colors rounded-full p-2 ${
                isScrolled
                  ? 'text-wine hover:text-wine-light'
                  : 'text-[#f7e6a9] bg-cream-light/[0.06] backdrop-blur-[2px] border border-white/20 hover:text-cream-light [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.9))]'
              }`}
            >
              <Instagram className="w-5 h-5" strokeWidth={2.25} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-full transition-colors ${
              isScrolled
                ? 'text-wine'
                : 'text-[#f7e6a9] [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.85))]'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-cream-light/75 backdrop-blur-md border-t border-gold/15 shadow-lg">
            <div className="flex flex-col items-center py-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-wine-dark hover:text-wine transition-colors text-lg tracking-wider uppercase font-extrabold py-2"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="https://www.instagram.com/the__ashes__?igsh=MWlhZG9rbWJqM2o2eQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-wine hover:text-wine-light transition-colors mt-2"
              >
                <Instagram className="w-6 h-6" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
