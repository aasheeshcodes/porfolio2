import Navbar     from '../components/Navbar'
import Hero       from '../components/Hero'
import TechStrip  from '../components/TechStrip'
import Skills     from '../components/Skills'
import Experience from '../components/Experience'
import Projects   from '../components/Projects'
import Contact    from '../components/Contact'
import Footer     from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TechStrip />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}
