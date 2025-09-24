"use client"
import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-blue-800 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Russia–Ukraine War</h1>
        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/background">Background</Link>
          <Link href="/reasons">Reasons</Link>
          <Link href="/effects">Effects</Link>
          <Link href="/peace">Peace Efforts</Link>
          <Link href="/future">Future</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
