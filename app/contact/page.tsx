'use client'
import { motion } from 'framer-motion'
import ContactForm from '../../components/ContactForm'

export default function ContactPage() {
  return (
    <section className="relative min-h-screen py-20 px-6 flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-white to-cyan-50">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h1 className="text-5xl font-extrabold text-gray-900">
          Get in <span className="text-cyan-600">Touch</span>
        </h1>
        <p className="mt-3 text-gray-600 text-lg max-w-2xl mx-auto">
          Have a question, collaboration idea, or custom photography request? We’d love to hear from you.
        </p>
      </motion.div>

      <div className="w-full max-w-3xl">
        <ContactForm />
      </div>
    </section>
  )
}
