import Navbar from "../components/Navbar"
import Hero from "../sections/Hero"
import About from "../sections/About"
import Features from "../sections/Features"
import Visualization from "../sections/Visualization"
import Services from "../sections/Services"
import Gallery from "../sections/Gallery"
import Stats from "../sections/Stats"
import Contact from "../sections/Contact"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Gallery />
      <About />
 
      <Visualization />
      <Services />
        <Features />
      <Stats />
      <Contact />
      <Footer />
    </>
  )
}
