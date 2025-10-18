import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })
const lora = Lora({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Le Délice Desserts - Luxury Macarons & Delights",
  description: "Exquisite desserts at an affordable price, gluten free and with a minimum of sugar.",
  generator: "v0.app",
}
function Header(){
  return(
    <nav className="flex items-center justify-between px-8 py-6 md:px-16">
        <div className="flex items-center gap-12">
          <a href="#" className="text-sm font-medium text-[#d4af9f] hover:text-white transition-colors">
            HOME
          </a>
          <a href="#" className="text-sm font-medium text-[#d4af9f] hover:text-white transition-colors">
            PRODUCT
          </a>
        </div>

        {/* Logo */}
        <div className="text-center">
          <div className="text-2xl font-serif text-white tracking-widest">LE</div>
          <div className="text-3xl font-serif text-[#d4af9f] italic">Délice</div>
          <div className="text-xs font-medium text-[#d4af9f] tracking-widest">DESSERTS</div>
        </div>

        <div className="flex items-center gap-12">
          <a href="#" className="text-sm font-medium text-[#d4af9f] hover:text-white transition-colors">
            ABOUT
          </a>
          <a href="#" className="text-sm font-medium text-[#d4af9f] hover:text-white transition-colors">
            CONTACT
          </a>
        </div>
      </nav>
  )
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lora.variable} font-sans antialiased`}>
        <Header/>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
