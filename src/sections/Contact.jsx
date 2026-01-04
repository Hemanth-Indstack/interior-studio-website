export default function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">

        {/* GREEN STRIP BACKGROUND */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-48 bg-[#cfd8b8]" />

        <div className="relative grid md:grid-cols-2 gap-16 items-center">

          {/* FORM CARD */}
          <div className="relative z-10 bg-white shadow-2xl p-10 max-w-md">
            <h2 className="text-3xl font-montserrat font-bold text-center">
              Contact Us
            </h2>

            <form className="mt-8 space-y-6">
              {/* NAME */}
              <input
                type="text"
                placeholder="Enter your Name"
                className="w-full border-b border-gray-500 focus:outline-none focus:border-black py-2 text-sm"
              />

              {/* EMAIL */}
              <input
                type="email"
                placeholder="Enter a valid email address"
                className="w-full border-b border-gray-500 focus:outline-none focus:border-black py-2 text-sm"
              />

              {/* MESSAGE */}
              <textarea
                rows="3"
                placeholder="Enter your message"
                className="w-full border-b border-gray-500 focus:outline-none focus:border-black py-2 text-sm resize-none"
              />

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full bg-[#6f7f3a] text-white py-3 mt-4 text-sm tracking-widest hover:opacity-90 transition"
              >
                SUBMIT
              </button>
            </form>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <img
              src="/images/contact-image.jpg"
              alt="Contact"
              className="w-full max-w-sm ml-auto"
            />
          </div>

        </div>

        {/* CREDIT */}
        <p className="mt-10 text-center text-sm text-gray-600">
          Image from <span className="underline">Freepik</span>
        </p>

      </div>
    </section>
  )
}
