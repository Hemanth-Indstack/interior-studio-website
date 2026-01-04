export default function Footer() {
  return (
    <footer className="bg-[#2f2f2f] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-20">

        {/* TOP */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* BRAND */}
          <div>
            <h3 className="text-white text-2xl font-montserrat font-semibold">
              Design Studio
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-gray-400 font-opensans">
              We design and deliver beautiful interiors for homes, hotels,
              and modern workplaces with a focus on simplicity and elegance.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="text-white text-sm tracking-widest font-montserrat">
              QUICK LINKS
            </h4>
            <ul className="mt-6 space-y-3 text-sm font-opensans">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#projects" className="hover:text-white">Projects</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white text-sm tracking-widest font-montserrat">
              CONTACT
            </h4>
            <ul className="mt-6 space-y-3 text-sm font-opensans text-gray-400">
              <li>Hyderabad, India</li>
              <li>contact@designstudio.com</li>
              <li>+91 98765 43210</li>
            </ul>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="my-12 h-px bg-gray-600/40" />

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} Design Studio. All rights reserved.
          </p>
          <p className="mt-4 md:mt-0">
            Images from <span className="underline">Freepik</span>
          </p>
        </div>

      </div>
    </footer>
  )
}
