import Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import FloatingWidget from './components/FloatingWidget'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Education from './sections/Education'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        {/* <Contact /> */}
      </main>
      <Footer />
      <FloatingWidget />
      <BackToTop />
    </div>
  )
}
