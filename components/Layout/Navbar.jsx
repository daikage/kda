import Navbar from './components/Layout/Navbar.jsx'
import Footer from './components/Layout/Footer.jsx'
import Hero from './components/Sections/Hero.jsx'
import ProductGrid from './components/Sections/ProductGrid.jsx'
import OurSecret from './components/Sections/OurSecret.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductGrid />
        <OurSecret />
      </main>
      <Footer />
    </>
  )
}

export default App
