"use client";
import { motion } from "framer-motion";
import { Instagram, Facebook, Camera, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 bg-white/70 backdrop-blur-lg border-t border-gray-200 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left Section */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center md:text-left"
        >
          <h3 className="text-2xl font-extrabold text-gray-800 drop-shadow-sm">
            Studio<span className="text-cyan-600">.</span>
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            © {new Date().getFullYear()} Photography Studio. All rights reserved.
          </p>
        </motion.div>

        {/* Middle Section */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-2 text-gray-600 text-sm"
        >
          <Camera className="w-4 h-4 text-cyan-600" />
          <span>Capturing your moments beautifully</span>
        </motion.div>

        {/* Right Section: Social Icons */}
        <div className="flex space-x-5">
          <motion.div whileHover={{ scale: 1.2, rotate: 5 }}>
            <Link
              href="https://instagram.com"
              target="_blank"
              className="text-gray-700 hover:text-cyan-600 transition-colors"
            >
              <Instagram size={22} />
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.2, rotate: 5 }}>
            <Link
              href="https://facebook.com"
              target="_blank"
              className="text-gray-700 hover:text-cyan-600 transition-colors"
            >
              <Facebook size={22} />
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.2, rotate: 5 }}>
            <Link
              href="mailto:contact@studio.com"
              className="text-gray-700 hover:text-cyan-600 transition-colors"
            >
              <Mail size={22} />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Glow Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-600/50 to-transparent animate-pulse"></div>
    </footer>
  );
}
