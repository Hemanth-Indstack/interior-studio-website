import { motion } from "framer-motion"

export default function About() {
  return (
   <section id="about" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-montserrat font-light leading-tight">
            About Our <br />
            <span className="font-bold">Interior Studio</span>
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur.
          </p>

          <button className="mt-8 px-6 py-3 border-2 border-[#7b8f5b] text-sm uppercase tracking-wide hover:bg-[#7b8f5b] hover:text-white transition">
            Learn More
          </button>
        </motion.div>

        {/* ================= RIGHT IMAGE STACK ================= */}
        <div className="relative w-full h-[520px]">

          {/* GREY BACK BLOCK */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="absolute top-0 right-0 w-[70%] h-[70%] bg-gray-200"
          />

          {/* GREEN BACK BLOCK */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute bottom-0 left-10 w-[65%] h-[65%] bg-[#b4bd9b]"
          />

          {/* MAIN IMAGE */}
          <motion.img
            src="/images/about.jpg"
            alt="Interior Studio"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute inset-0 m-auto w-[75%] h-[75%] object-cover shadow-xl"
          />
        </div>
      </div>
    </section>
  )
}
