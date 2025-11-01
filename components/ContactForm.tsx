'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const fd = new FormData(e.target as HTMLFormElement)
    const payload = Object.fromEntries(fd.entries())
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(payload) })
      const json = await res.json()
      if (json.ok) setStatus('sent')
      else setStatus('error')
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="backdrop-blur-xl bg-white/70 border border-white/40 shadow-[0_8px_30px_rgba(0,0,0,0.12)] p-8 rounded-2xl space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Your name"
          required
          className="w-full p-3 rounded-lg border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition"
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          required
          className="w-full p-3 rounded-lg border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition"
        />
      </div>

      <input
        name="subject"
        placeholder="Subject"
        className="w-full p-3 rounded-lg border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition"
      />

      <textarea
        name="message"
        placeholder="Your message..."
        rows={5}
        className="w-full p-3 rounded-lg border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition"
      />

      <div className="flex items-center gap-3">
        <button
          disabled={status === 'sending'}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-500 text-white font-semibold shadow-lg shadow-cyan-200 hover:scale-105 active:scale-95 transition-transform"
        >
          <Send className="w-4 h-4" /> Send Message
        </button>

        {status === 'sending' && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-gray-500"
          >
            Sending…
          </motion.span>
        )}
        {status === 'sent' && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-green-600"
          >
            ✅ Sent! We’ll reply soon.
          </motion.span>
        )}
        {status === 'error' && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-red-600"
          >
            ❌ Error. Try again.
          </motion.span>
        )}
      </div>
    </motion.form>
  )
}
