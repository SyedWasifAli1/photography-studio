"use client";
import { motion } from "framer-motion";
import Link from "next/link";

type Pkg = { id: string; title: string; price: string; list: string[] };

export default function PackageCard({
  pkg,
  showDetails = false,
}: {
  pkg: Pkg;
  showDetails?: boolean;
}) {
  return (
    <motion.article
      whileHover={{ scale: 1.04, rotateY: 3, rotateX: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 10 }}
      className="rounded-2xl bg-white/70 backdrop-blur-lg p-6 shadow-lg border border-gray-100 hover:shadow-cyan-200/50 transition-all duration-300 relative overflow-hidden"
    >
      {/* Subtle gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-50 via-transparent to-white pointer-events-none"></div>

      <div className="relative z-10">
        <h3 className="text-2xl font-extrabold text-gray-800">{pkg.title}</h3>
        <p className="mt-2 text-cyan-600 font-bold text-lg">{pkg.price}</p>

        <ul className="mt-4 space-y-2 text-gray-600">
          {pkg.list.map((l, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="text-cyan-500 text-lg">•</span>
              <span>{l}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              href="/book"
              className="inline-block px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-500 text-white font-semibold shadow-md hover:shadow-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
            >
              Choose
            </Link>
          </motion.div>

          {showDetails && (
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="text-sm text-gray-500 hover:text-cyan-600 cursor-pointer"
            >
              More details →
            </motion.span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
