'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {  X, Send, Bot } from 'lucide-react'

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [chat, setChat] = useState<string[]>([])

  function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!message.trim()) return
    setChat([...chat, message])
    setMessage('')
    // simulate bot reply
    setTimeout(() => {
      setChat(prev => [...prev, 'Thanks for reaching out! We’ll get back to you soon.'])
    }, 700)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      {!open && (
        <motion.button
          onClick={() => setOpen(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-4 rounded-full bg-gradient-to-r from-cyan-600 to-blue-500 text-white shadow-lg shadow-cyan-200 hover:shadow-cyan-300 transition-all"
          aria-label="Open Chatbot"
        >
          <Bot  className="w-6 h-6" />
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative w-80 sm:w-96 h-96 bg-white/90 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-cyan-600 to-blue-500 text-white">
              <h3 className="font-semibold">Studio Assistant 🤖</h3>
              <button onClick={() => setOpen(false)} aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm text-gray-700">
              {chat.length === 0 ? (
                <p className="text-gray-500 italic">Hi there 👋 — how can I help you today?</p>
              ) : (
                chat.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-2 rounded-lg max-w-[80%] ${
                      i % 2 === 0
                        ? 'bg-cyan-100 text-gray-800 self-end ml-auto'
                        : 'bg-gray-100 text-gray-700 self-start'
                    }`}
                  >
                    {msg}
                  </motion.div>
                ))
              )}
            </div>

            {/* Input */}
            <form onSubmit={sendMessage} className="flex items-center gap-2 p-3 border-t bg-white/80">
              <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 p-2 text-sm rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none"
              />
              <button
                type="submit"
                className="p-2 bg-cyan-600 rounded-lg text-white hover:bg-cyan-700 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
