import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { MenuSection } from '@/components/menu-section'
import { FeaturesSection } from '@/components/features-section'
import { DeliverySection } from '@/components/delivery-section'
import { GallerySection } from '@/components/gallery-section'
import { QuotesSection } from '@/components/quotes-section'
import { InstagramSection } from '@/components/instagram-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { CartSidebar } from '@/components/cart-sidebar'
import { CartButton } from '@/components/cart-button'

export default function HomePage() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <FeaturesSection />
      <DeliverySection />
      <GallerySection />
      <QuotesSection />
      <InstagramSection />
      <ContactSection />
      <Footer />
      <CartSidebar />
      <CartButton />
    </main>
  )
}
