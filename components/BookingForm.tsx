'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function BookingForm() {
  const [status, setStatus] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const fd = new FormData(e.target as HTMLFormElement)
    const payload = Object.fromEntries(fd.entries())
    setStatus('sending')
    try {
      const res = await fetch('/api/book', { method: 'POST', body: JSON.stringify(payload) })
      const json = await res.json()
      if (json.ok) setStatus('sent')
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="space-y-4 bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.3)] transform transition-all duration-500"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Your name"
          required
          className="p-3 rounded-xl bg-white/80 border border-gray-200 shadow-inner focus:ring-2 focus:ring-cyan-500 outline-none transition"
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          required
          className="p-3 rounded-xl bg-white/80 border border-gray-200 shadow-inner focus:ring-2 focus:ring-cyan-500 outline-none transition"
        />
      </div>

      <input
        name="date"
        type="date"
        className="w-full p-3 rounded-xl bg-white/80 border border-gray-200 shadow-inner focus:ring-2 focus:ring-cyan-500 outline-none transition"
      />

      <textarea
        name="notes"
        placeholder="Notes about your session"
        rows={4}
        className="w-full p-3 rounded-xl bg-white/80 border border-gray-200 shadow-inner focus:ring-2 focus:ring-cyan-500 outline-none transition"
      />

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-500 text-white font-semibold shadow-lg hover:shadow-cyan-500/40 transition-all"
      >
        Send Booking
      </motion.button>

      {status === 'sending' && <p className="text-sm text-gray-400 text-center">Sending...</p>}
      {status === 'sent' && <p className="text-sm text-green-500 text-center">✅ Sent! We'll contact you soon.</p>}
      {status === 'error' && <p className="text-sm text-red-500 text-center">❌ Error. Try again later.</p>}
    </motion.form>
  )
}
