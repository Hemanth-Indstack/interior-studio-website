import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const allImages = [
  "/images/gallery-1.jpg",
  "/images/gallery-2.jpg",
  "/images/gallery-3.jpg",
  "/images/gallery-4.avif",
  "/images/gallery-5.webp",
  "/images/gallery-6.avif",
  "/images/gallery-7.webp",
  "/images/gallery-8.jpg",
  "/images/gallery-9.jpg",
]

export default function Gallery() {
  const [visibleCount, setVisibleCount] = useState(6)
  const [selectedImage, setSelectedImage] = useState(null)

  const showMore = () => setVisibleCount(allImages.length)
  const showLess = () => setVisibleCount(6)

  return (
    <section id="projects" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-montserrat font-light">
            Our <span className="font-semibold">Projects</span>
          </h2>
          <p className="mt-6 text-gray-600 font-opensans">
            A curated selection of interiors designed with purpose and elegance.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {allImages.slice(0, visibleCount).map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => setSelectedImage(src)}
            >
              <img
                src={src}
                alt="Gallery"
                className="w-full h-[320px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition" />
            </motion.div>
          ))}
        </div>

        {/* LOAD MORE / LESS */}
        <div className="mt-16 text-center">
          {visibleCount < allImages.length ? (
            <button
              onClick={showMore}
              className="px-10 py-3 border-2 border-[#b4bd9b] text-sm uppercase tracking-wide hover:bg-[#b4bd9b] hover:text-white transition"
            >
              Load More
            </button>
          ) : (
            <button
              onClick={showLess}
              className="px-10 py-3 border-2 border-[#b4bd9b] text-sm uppercase tracking-wide hover:bg-[#b4bd9b] hover:text-white transition"
            >
              Show Less
            </button>
          )}
        </div>

      </div>

      {/* POPUP / LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[999] bg-black/80 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage}
              className="max-w-full max-h-[90vh] rounded-xl shadow-2xl"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />

            {/* CLOSE */}
            <button
              className="absolute top-6 right-6 text-white text-3xl"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  )
}
