'use client'

import Hero from '../components/Hero'
import { packages, gallery } from '../data/mock'
import PackageCard from '@/components/PackageCard'
import GalleryGrid from '@/components/GalleryGrid'
import { motion } from 'framer-motion'

export default function HomePage() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-cyan-50 via-white to-cyan-100 overflow-hidden">
      {/* ✨ Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <Hero />
      </motion.div>

      {/* 🌟 Popular Packages */}
      <motion.section
        className="mt-20 px-6 md:px-16"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
          Popular <span className="text-cyan-600">Packages</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ scale: 1.05, rotateX: 3, rotateY: -3 }}
              transition={{ type: 'spring', stiffness: 200, damping: 10 }}
              className="bg-white/80 backdrop-blur-lg border border-white/50 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <PackageCard pkg={p} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 🖼 Gallery Section */}
      <motion.section
        className="mt-24 px-6 md:px-16 mb-20"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
          Explore Our <span className="text-cyan-600">Gallery</span>
        </h2>

        <div className="mt-10">
          <GalleryGrid images={gallery.slice(0, 6)} />
        </div>
      </motion.section>
    </section>
  )
}
