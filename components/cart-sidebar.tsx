'use client'

import { useCart } from '@/lib/cart-context'
import { X, Plus, Minus, ShoppingBag, MapPin, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LocationAutocomplete } from './location-autocomplete'

export function CartSidebar() {
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal, setCartItems } = useCart()
  const [isMounted, setIsMounted] = useState(false)
  const [isCheckoutView, setIsCheckoutView] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  
  // Checkout form state
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  // Prevent hydration errors
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Reset checkout view when cart closes
  useEffect(() => {
    if (!isCartOpen) {
      setIsCheckoutView(false)
      setIsSuccess(false)
    }
  }, [isCartOpen])

  if (!isMounted) return null

  const handleCheckout = () => {
    if (cartItems.length === 0) return

    // Show success message instead of opening WhatsApp
    setIsSuccess(true)
    
    // Clear cart after a small delay
    setTimeout(() => {
      if(setCartItems) setCartItems([])
    }, 2000)
  }

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-cream-light shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gold/20">
          {isCheckoutView ? (
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsCheckoutView(false)}
                className="p-2 -ml-2 hover:bg-wine/10 rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-wine" />
              </button>
              <h2 className="font-[family-name:var(--font-script)] text-3xl text-wine">
                Checkout Details
              </h2>
            </div>
          ) : (
            <h2 className="font-[family-name:var(--font-script)] text-4xl text-wine flex items-center gap-3">
              <ShoppingBag className="w-6 h-6" />
              Your Cart
            </h2>
          )}
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-wine/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-wine" />
          </button>
        </div>

        {/* Content Area */}
        {isSuccess ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="font-[family-name:var(--font-script)] text-4xl text-wine">Order Placed Successfully!</h3>
            <p className="text-wine/70 text-lg">Thank you for your order, {name || 'friend'}!<br/>Your handcrafted treats will be on their way soon.</p>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="mt-8 px-8 py-3 bg-wine text-cream-light rounded-full font-medium tracking-wider uppercase text-sm hover:bg-wine-light transition-all shadow-md"
            >
              Continue Shopping
            </button>
          </div>
        ) : isCheckoutView ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
            {/* Map Embed */}
            <div className="rounded-2xl overflow-hidden border border-gold/20 shadow-sm relative h-48 bg-cream">
              <iframe
                src="https://maps.google.com/maps?q=Delhi+NCR&t=&z=10&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
              <div className="absolute top-2 left-2 bg-cream-light/90 backdrop-blur-sm px-3 py-1 rounded-full border border-gold/30 text-xs font-medium text-wine flex items-center gap-1 shadow-sm pointer-events-none">
                <MapPin className="w-3 h-3" /> Delivery Area
              </div>
            </div>

            {/* Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-wine/80 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-white focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-wine/80 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-white focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-wine/80 mb-1">Delivery Address</label>
                <LocationAutocomplete 
                  value={address}
                  onChange={setAddress}
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="mt-2">
              <label className="block text-sm font-medium text-wine/80 mb-2">Payment Method</label>
              <div className="flex items-center justify-between p-4 rounded-xl border-2 border-wine bg-wine/5">
                <span className="font-semibold text-wine">Cash On Delivery (COD)</span>
                <div className="w-5 h-5 rounded-full border-4 border-wine bg-cream-light" />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-wine/50 space-y-4">
              <ShoppingBag className="w-16 h-16 opacity-20" />
              <p className="text-lg">Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gold/10 relative group">
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-wine text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                >
                  <X className="w-3 h-3" />
                </button>
                
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-cream shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl">🧁</div>
                  )}
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-wine line-clamp-1">{item.name}</h3>
                    <p className="text-sm text-wine/70">{item.price}</p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 bg-cream rounded-full px-3 py-1 border border-gold/20">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="text-wine hover:text-wine-light transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-medium text-sm w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="text-wine hover:text-wine-light transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        )}

        {/* Footer */}
        {cartItems.length > 0 && !isSuccess && (
          <div className="border-t border-gold/20 p-6 bg-white">
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between text-wine/70 text-sm">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex items-center justify-between text-wine/70 text-sm">
                <span>Delivery Fee</span>
                <span>₹40</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gold/10">
                <span className="text-lg font-medium text-wine/80">Total to Pay</span>
                <span className="text-2xl font-bold text-wine">₹{cartTotal + 40}</span>
              </div>
            </div>
            
            {isCheckoutView ? (
              <button 
                onClick={handleCheckout}
                className="w-full py-4 bg-wine text-cream-light rounded-full font-medium tracking-wider uppercase text-sm hover:bg-wine-light transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <span>Place Order (COD)</span>
              </button>
            ) : (
              <button 
                onClick={() => setIsCheckoutView(true)}
                className="w-full py-4 bg-wine text-cream-light rounded-full font-medium tracking-wider uppercase text-sm hover:bg-wine-light transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )
}
