import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const handleScroll = (id) => {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
    setOpen(false)
  }

  return (
    <>
      {/* TOP BAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-transparent">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between text-green">
          <h1 className="text-2xl font-montserrat font-light">
            Logo
          </h1>

          {/* HAMBURGER */}
          <button
            onClick={() => setOpen(true)}
            className="flex flex-col gap-1"
          >
            <span className="w-7 h-[2px] bg-black"></span>
            <span className="w-7 h-[2px] bg-black"></span>
            <span className="w-7 h-[2px] bg-black"></span>
          </button>
        </div>
      </header>

      {/* MENU OVERLAY */}
      {open && (
        <div className="fixed inset-0 bg-white z-[999] flex flex-col items-center justify-center">
          
          {/* CLOSE */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-8 right-8 text-3xl"
          >
            ✕
          </button>

          {/* MENU ITEMS */}
          <nav className="flex flex-col gap-8 text-2xl font-montserrat font-light text-black">
  <button onClick={() => handleScroll("home")}>
    Home
  </button>

  <button onClick={() => handleScroll("about")}>
    About Studio
  </button>

  <button onClick={() => handleScroll("projects")}>
    Our Projects
  </button>

  <button onClick={() => handleScroll("contact")}>
    Contact Us
  </button>
</nav>

        </div>
      )}
    </>
  )
}
