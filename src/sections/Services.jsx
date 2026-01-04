import { motion } from "framer-motion"
import { FaProjectDiagram, FaCouch, FaHome } from "react-icons/fa"

const services = [
  {
    title: "PROJECTS",
    icon: <FaProjectDiagram />,
    desc: "Sample text. Click to select the text box. Click again or double click to start editing the text."
  },
  {
    title: "GREAT DESIGN",
    icon: <FaCouch />,
    desc: "Sample text. Click to select the text box. Click again or double click to start editing the text."
  },
  {
    title: "HOME DECOR",
    icon: <FaHome />,
    desc: "Sample text. Click to select the text box. Click again or double click to start editing the text."
  }
]

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-32 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/services-bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/25" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="max-w-3xl ml-auto text-right text-white">
          <h2 className="text-4xl md:text-5xl font-montserrat font-light leading-tight">
            We design & deliver beautiful <br />
            <span className="font-semibold">
              hotels, luxury homes and <br />
              innovative workplace interiors
            </span>
          </h2>
          <p className="mt-4 text-sm text-white/80">
            Image from <span className="underline">Freepik</span>
          </p>
        </div>

        {/* Cards */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-end">
          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.04 }}
              className="
                group w-[300px]
                rounded-2xl
                bg-white/80 backdrop-blur-lg
                border border-white/40
                px-8 py-10
                shadow-[0_20px_40px_rgba(0,0,0,0.12)]
                transition-all duration-300
              "
            >
              {/* Icon */}
              <div className="
                w-14 h-14 rounded-xl
                bg-gradient-to-br from-gray-100 to-gray-200
                flex items-center justify-center
                text-gray-600 text-xl
                group-hover:scale-110
                transition
              ">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-xs font-montserrat tracking-[0.3em] text-gray-500">
                {item.title}
              </h3>

              {/* Text */}
              <p className="mt-4 text-sm text-gray-700 leading-relaxed font-opensans">
                {item.desc}
              </p>

              {/* Bottom accent */}
              <div className="mt-6 h-[2px] w-10 bg-[#b4bd9b] opacity-0 group-hover:opacity-100 transition" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
