import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Visualization() {
  const [open, setOpen] = useState(false)

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-24 items-start">

        {/* ================= LEFT IMAGE STACK ================= */}
        <div className="relative h-[520px]">

          {/* GREY SEMI CIRCLE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-gray-200"
          />

          {/* STRIPED CIRCLE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full border-[10px] border-gray-300 border-dashed"
          />

          {/* MAIN IMAGE */}
          <motion.img
            src="/images/visual.jpg"
            alt="Visualization"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="absolute inset-0 m-auto w-[80%] h-[80%] object-cover shadow-xl"
          />

          {/* GREEN BLOCK */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="absolute bottom-0 right-0 w-[60%] h-[35%] bg-[#b4bd9b] -z-10"
          />
        </div>

        {/* ================= RIGHT TEXT CARD ================= */}
        <motion.div
          layout
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative bg-white p-10 shadow-lg"
        >
          <h2 className="text-4xl font-montserrat font-bold">
            Real-time Visualization
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed font-opensans">
            Elit ut aliquam purus sit amet luctus venenatis. Ridiculus mus
            mauris vitae ultricies leo integer malesuada.
          </p>

          {/* EXPANDABLE CONTENT */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden"
              >
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Massa enim nec dui nunc mattis enim. Sagittis vitae et leo
                  duis ut. Lacus suspendisse faucibus interdum. Sed viverra
                  tellus in hac habitasse platea dictumst vestibulum.
                </p>

                <p className="mt-4 text-sm text-gray-400">
                  Images from <span className="underline">Freepik</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="mt-8 flex items-center gap-3 text-sm uppercase tracking-wide font-semibold text-[#7b8f5b]"
          >
            {open ? "Learn Less" : "Learn More"}

            {/* ROTATING ICON */}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="inline-block"
            >
              ↓
            </motion.span>
          </button>
        </motion.div>

      </div>
    </section>
  )
}
