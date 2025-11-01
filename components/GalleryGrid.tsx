"use client";
import { motion } from "framer-motion";

type Image = { id: string; src: string; alt?: string };

export default function GalleryGrid({ images }: { images: Image[] }) {
  return (
    <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map((img, i) => (
        <motion.div
          key={img.id}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          whileHover={{
            scale: 1.05,
            rotateX: 2,
            rotateY: -2,
            boxShadow: "0 12px 30px rgba(0, 200, 255, 0.3)",
          }}
          className="relative aspect-square rounded-xl overflow-hidden bg-white/70 backdrop-blur-md shadow-md border border-gray-100 transition-all duration-300 group"
        >
          <img
            src={img.src}
            alt={img.alt || "photo"}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Overlay on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end justify-center p-4"
          >
            <p className="text-white text-sm font-medium tracking-wide">
              {img.alt || "Photography"}
            </p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
