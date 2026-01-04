import { motion } from "framer-motion"
import { fadeUp } from "../animations/fadeUp"

export default function Hero() {
  return (
    
    <section
      className="relative min-h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('/images/hero2.jpg')",
      }}
    > 
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* CONTENT */}
      <div className="relative z-10 w-full">
        <div className="max-w-6xl mx-auto px-6">

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-montserrat text-white text-[38px] md:text-[64px] leading-[1.15] font-light max-w-4xl"
          >
            Visit Our Inspirational <br />
            <span className="font-bold">Showrooms Today!</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mt-8 max-w-2xl text-white/90 font-opensans text-lg leading-relaxed"
          >
            Sample text. Click to select the text box. Click again or double click
            to start editing the text.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
          >
            <button className="mt-10 border-2 border-white text-white px-10 py-3 uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-black transition duration-300">
              Learn More
            </button>
          </motion.div>

        </div>
      </div>
    </section>
    
  )
}
