'use client'

import { useCart } from '@/lib/cart-context'
import { ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'

export function CartButton() {
  const { cartCount, setIsCartOpen } = useCart()
  const [isMounted, setIsMounted] = useState(false)
  const [isBumping, setIsBumping] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Animate button when count changes
  useEffect(() => {
    if (cartCount > 0) {
      setIsBumping(true)
      const timer = setTimeout(() => setIsBumping(false), 300)
      return () => clearTimeout(timer)
    }
  }, [cartCount])

  if (!isMounted) return null

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      className={`fixed bottom-8 right-8 z-40 bg-wine text-cream-light p-4 rounded-full shadow-2xl hover:bg-wine-light hover:-translate-y-1 transition-all duration-300 ${
        isBumping ? 'scale-110' : 'scale-100'
      }`}
      aria-label="Open cart"
    >
      <ShoppingBag className="w-6 h-6" />
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-gold text-wine text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-cream-light shadow-md">
          {cartCount}
        </span>
      )}
    </button>
  )
}
