import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { WhatsAppFab } from './components/layout/WhatsAppFab'
import { BookingChannels } from './components/sections/BookingChannels'
import { Amenities } from './components/sections/Amenities'
import { FactsBar } from './components/sections/FactsBar'
import { Hero } from './components/sections/Hero'
import { Properties } from './components/sections/Properties'
import { Rates } from './components/sections/Rates'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FactsBar />
        <Properties />
        <Amenities />
        <Rates />
        <BookingChannels />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}