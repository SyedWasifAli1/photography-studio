"use client";
import PackageCard from "@/components/PackageCard";
import { motion } from "framer-motion";
import { packages } from "@/data/mock";

export default function PackagesPage() {
  return (
    <section className="py-20 px-6 md:px-12 bg-gradient-to-b from-white via-cyan-50/30 to-white min-h-screen">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold text-gray-900 drop-shadow-sm"
        >
          Packages
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-3 text-gray-600 text-lg"
        >
          Choose a package that fits your moment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {packages.map((p) => (
            <PackageCard key={p.id} pkg={p} showDetails />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
