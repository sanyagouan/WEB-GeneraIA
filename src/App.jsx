import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Manifesto from './components/Manifesto'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Manifesto />
      </main>
      <Footer />
    </div>
  )
}

export default App
