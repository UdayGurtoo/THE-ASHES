import type { Metadata } from 'next'
import { Cormorant_Garamond, Style_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/lib/cart-context'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
})

const styleScript = Style_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
})

export const metadata: Metadata = {
  title: 'The Ashes | Sweetly Burnt - Handcrafted Home Bakery Delhi NCR',
  description: 'Handcrafted desserts made with warmth, nostalgia, and comfort. Premium home bakery in Delhi NCR offering cookies, cakes, muffins, tiramisu, and more. Order now for delivery in Anand Vihar, Indirapuram, Mayur Vihar, and surrounding areas.',
  keywords: 'Home Bakery Delhi NCR, Custom Cakes Delhi, Luxury Desserts Delhi, Homemade Cookies Delhi, Artisanal Bakery Delhi, The Ashes Bakery',
  generator: 'v0.app',
  openGraph: {
    title: 'The Ashes | Sweetly Burnt',
    description: 'Handcrafted desserts made with warmth, nostalgia, and comfort.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${styleScript.variable} bg-background`}>
      <body className="font-serif antialiased">
        <CartProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </CartProvider>
      </body>
    </html>
  )
}
