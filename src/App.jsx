import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Section from './components/Section'
import About from './components/About'
import Stack from './components/Stack'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'


function App() {
 return (
    <> 
      <Header />
      <main>
        <Hero />
          <About />            
          
          <Stack />

          <Projects />

          <Experience />

          <Education />

          <Contact />
        
      </main>
      <Footer />
    </>
  )
}

export default App
