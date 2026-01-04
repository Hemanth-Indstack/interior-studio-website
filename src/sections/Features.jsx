import { motion } from "framer-motion"
import { FaCouch, FaRulerCombined, FaLightbulb, FaPaintRoller } from "react-icons/fa"

const features = [
  {
    icon: <FaRulerCombined />,
    title: "Interior Design",
    desc: "Thoughtfully designed spaces that balance aesthetics, comfort, and functionality."
  },
  {
    icon: <FaCouch />,
    title: "Custom Furniture",
    desc: "Handcrafted furniture tailored to your space, lifestyle, and personality."
  },
  {
    icon: <FaLightbulb />,
    title: "Lighting Design",
    desc: "Layered lighting concepts that enhance mood, depth, and architectural beauty."
  },
  {
    icon: <FaPaintRoller />,
    title: "Home Decor",
    desc: "Finishing touches that transform interiors into timeless living experiences."
  }
]

export default function Features() {
  return (
    <section className="py-32 bg-gradient-to-b from-[#f7f7f7] to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-montserrat font-light">
            Our <span className="font-bold">Expertise</span>
          </h2>
          <p className="mt-6 text-gray-600 font-opensans">
            We design interiors that feel intentional, elegant, and deeply personal.
          </p>
        </motion.div>

        {/* FEATURES GRID */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="relative group bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* GLOW */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-br from-[#b4bd9b]/30 to-transparent"></div>

              {/* ICON */}
              <div className="relative z-10 w-14 h-14 flex items-center justify-center rounded-xl bg-[#b4bd9b] text-white text-2xl">
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="relative z-10 mt-6 text-lg font-montserrat font-semibold">
                {item.title}
              </h3>

              {/* DESC */}
              <p className="relative z-10 mt-4 text-sm text-gray-600 leading-relaxed font-opensans">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
