import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import GroomingServices from './components/GroomingServices'
import Gallery from './components/Gallery'
import PetHotel from './components/PetHotel'
import PetShop from './components/PetShop'
import VetConsultation from './components/VetConsultation'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Booking from './components/Booking'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream-50">
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <GroomingServices />
        <Gallery />
        <PetHotel />
        <PetShop />
        <VetConsultation />
        <Testimonials />
        <Location />
        <Booking />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
