'use client'

import { motion } from 'framer-motion'
import BookingForm from '../../components/BookingForm'

export default function BookingPage() {
  return (
    <section className="py-16 px-6 bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
          Book a <span className="text-cyan-600">Session</span>
        </h1>
        <p className="mt-3 text-gray-600 text-lg">
          Tell us about your shoot and we’ll get back to you with details and confirmation.
        </p>
      </motion.div>

      <div className="mt-10 flex justify-center">
        <div className="w-full max-w-2xl">
          <BookingForm />
        </div>
      </div>
    </section>
  )
}
