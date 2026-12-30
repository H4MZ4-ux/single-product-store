'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Home() {
  const [loading, setLoading] = useState(false)

  const handleBuy = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', { method: 'POST' })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Error starting checkout')
      }
    } catch (err) {
      alert('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1606514731054-0fa79cdfc93b?auto=format&fit=crop&w=1920&q=80"
          alt="Luxe Mug"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4">Luxe Mug</h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto">Elegant ceramic with a refined gold rim. Crafted for your daily ritual.</p>
          <p className="mt-6 text-3xl font-medium">£530</p>
          <button
            onClick={handleBuy}
            disabled={loading}
            className="mt-8 bg-white text-black px-10 py-4 text-lg font-medium rounded-full hover:bg-neutral-100 transition disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Buy Now'}
          </button>
        </div>
      </section>

      {/* Product details */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <Image
            src="https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80"
            alt="Mug detail"
            width={600}
            height={600}
            className="rounded-2xl shadow-2xl"
          />
        </div>
        <div>
          <h2 className="text-4xl font-light mb-6">Designed for Everyday Elegance</h2>
          <p className="text-lg text-neutral-600 leading-relaxed mb-6">
            Hand-finished ceramic mug with a subtle gold rim. Perfect capacity for your morning coffee or afternoon tea. Dishwasher safe (hand wash recommended to preserve the gold finish).
          </p>
          <ul className="space-y-3 text-neutral-700">
            <li>• Premium ceramic, 350ml capacity</li>
            <li>• Refined gold rim detailing</li>
            <li>• Comfortable handle</li>
            <li>• Elegant matte-gloss finish</li>
          </ul>
          <button
            onClick={handleBuy}
            disabled={loading}
            className="mt-10 bg-black text-white px-10 py-4 text-lg font-medium rounded-full hover:bg-neutral-800 transition disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Purchase for £530'}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 py-12 text-center text-neutral-500 text-sm">
        <p>© {new Date().getFullYear()} Luxe Mug. All rights reserved.</p>
        <p className="mt-2">Secure checkout powered by Stripe</p>
      </footer>
    </main>
  )
}