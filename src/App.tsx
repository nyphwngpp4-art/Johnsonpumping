import Header from './components/Header'
import Hero from './components/Hero'
import Residential from './components/Residential'
import Commercial from './components/Commercial'
import ReminderSignup from './components/ReminderSignup'
import TrustBand from './components/TrustBand'
import Footer from './components/Footer'

export default function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Residential />
        <Commercial />
        <ReminderSignup />
        <TrustBand />
      </main>
      <Footer />
    </div>
  )
}
