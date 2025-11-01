"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative mt-28 px-6 md:px-10 lg:px-16 py-16 bg-gradient-to-br from-white via-cyan-50 to-white rounded-3xl shadow-lg overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight text-gray-900 drop-shadow-sm">
            Capture your{" "}
            <span className="text-cyan-600 bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 to-blue-500">
              moment
            </span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg max-w-xl mx-auto lg:mx-0">
            Professional photography for weddings, portraits, and commercial
            projects — turning your special moments into timeless art.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                href="/book"
                className="inline-block rounded-lg px-8 py-3 bg-cyan-600 text-white font-semibold shadow-lg hover:shadow-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
              >
                Book Now
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                href="/gallery"
                className="inline-block rounded-lg px-8 py-3 border border-gray-200 bg-white text-gray-800 font-semibold hover:text-cyan-600 hover:border-cyan-600 hover:shadow-md transition-all duration-300"
              >
                View Gallery
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          {/* 3D Floating Image */}
          <motion.div
            whileHover={{ scale: 1.03, rotateY: 5, rotateX: 2 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl ring-1 ring-gray-100 bg-white"
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1691223714387-a74006933ffb?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800"
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Glow effect */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-2/3 h-16 bg-cyan-400/40 blur-3xl rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
}
