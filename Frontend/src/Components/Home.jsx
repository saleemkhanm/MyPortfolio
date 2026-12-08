import About from "./About"
import Contact from "./Contact"
import Education from "./Education"
import Footer from "./Footer"
import Header from "./Header"
import Hero from "./Hero"
import Projects from "./Projects"
import Skills from "./Skills"

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Education />
        <About />
        <Contact />
        
      </main>
      <Footer />
    </>
  )
}
