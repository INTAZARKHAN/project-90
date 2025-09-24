import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Russia–Ukraine War",
  description: "INTAZAR KHAN | Awareness website on Russia–Ukraine War",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
