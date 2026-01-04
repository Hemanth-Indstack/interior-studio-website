import { motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { FaCouch, FaUsers, FaUserFriends, FaAward } from "react-icons/fa"

/* ---------------- Counter ---------------- */
function Counter({ value }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const increment = Math.ceil(value / 60)

    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 20)

    return () => clearInterval(timer)
  }, [isInView, value])

  return <span ref={ref}>{count}</span>
}

/* ---------------- Section ---------------- */
export default function Stats() {
  const stats = [
    { icon: <FaCouch />, label: "PROJECTS", value: 100 },
    { icon: <FaUsers />, label: "CLIENTS", value: 40 },
    { icon: <FaUserFriends />, label: "OUR TEAM", value: 20 },
    { icon: <FaAward />, label: "AWARDS", value: 76 },
  ]

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold">
            About Design Studio
          </h2>

          <p className="mt-6 text-gray-600 font-opensans">
            Sample text. Click to select the text box. Click again or double click
            to start editing the text. Image from{" "}
            <span className="underline">Freepik</span>
          </p>
        </motion.div>

        {/* IMAGE BACKGROUND */}
        <div className="relative mt-24 h-[520px]">
  <div className="absolute right-0 w-[70%] h-full">
    <img
      src="/images/stats-image.jpg"
      className="w-full h-full object-cover"
    />
  </div>


          {/* STATS OVER IMAGE */}
          <div className="relative z-10 h-full flex items-center">
            <div className="grid grid-cols-2 gap-8 ml-0 md:ml-20">
              {stats.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  viewport={{ once: true }}
                  className="bg-[#6f7f3a] text-white w-[170px] h-[170px]
                             flex flex-col items-center justify-center"
                >
                  {/* ICON */}
                  <div className="text-xl mb-1 opacity-60">
                    {item.icon}
                  </div>

                  {/* LABEL */}
                  <p className="text-sm tracking-widest font-montserrat opacity-90">
                    {item.label}
                  </p>

                  {/* NUMBER */}
                  <div className="mt-4 text-4xl font-bold font-montserrat">
                    <Counter value={item.value} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
