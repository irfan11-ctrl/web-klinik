import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'Klinik Premium | Kesehatan & Kecantikan Terbaik',
  description: 'Klinik kesehatan, kecantikan, dan gigi premium dengan pelayanan terbaik dan teknologi modern.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${outfit.variable} flex flex-col min-h-screen`}>
        <Header />
        <main style={{ minHeight: '100vh' }}>{children}</main>
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  )
}
