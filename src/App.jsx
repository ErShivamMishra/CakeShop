import { useState } from 'react'
import { CakeSlice, Award, CalendarCheck, QrCode } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuShowcase from './components/MenuShowcase'
import LiveCakeBuilder from './components/LiveCakeBuilder'
import LoyaltyCard from './components/LoyaltyCard'
import BookingSection from './components/BookingSection'
import ShopLocation from './components/ShopLocation'
import QrModal from './components/QrModal'

export default function App() {
  const [isQrOpen, setIsQrOpen] = useState(false)
  const [selectedCake, setSelectedCake] = useState({
    name: '',
    weight: '',
    flavour: '',
    message: undefined,
  })

  const handleSelectCake = (name, weight, flavour = '', message = undefined) => {
    setSelectedCake({ name, weight, flavour, message })
    const el = document.getElementById('booking')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F8F4E9] pb-16 md:pb-0">
      {/* Deep Dark Chocolate Ganache Hero Wrapper + Full Uncropped 3D Drip Edge */}
      <div className="relative bg-[#4B2317]">
        <Navbar onOpenQr={() => setIsQrOpen(true)} />
        <Hero onBookSlide={handleSelectCake} />

        {/* Uncropped 3D Melted Chocolate Drip Transition into #F8F4E9 */}
        <div className="relative w-full overflow-hidden bg-[#F8F4E9] leading-none">
          <img
            src="/images/chocolate-drip-bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none block h-auto w-full"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[18%] bg-gradient-to-b from-[#4B2317] to-transparent"
          />
        </div>
      </div>

      <main className="relative z-10 -mt-[14%] bg-transparent sm:-mt-[22%] lg:-mt-[25%]">
        <MenuShowcase onSelectCake={handleSelectCake} />
        <LiveCakeBuilder onBookCustomCake={handleSelectCake} />
        <LoyaltyCard />
        <BookingSection
          prefillCake={selectedCake.name}
          prefillWeight={selectedCake.weight}
          prefillFlavour={selectedCake.flavour}
          prefillMessage={selectedCake.message}
        />
        <ShopLocation onOpenQr={() => setIsQrOpen(true)} />
      </main>

      <QrModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />

      {/* Mobile Sticky Bottom Bar for QR Walk-In Users */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#E5D3C2] bg-[#FFF8F0]/95 py-2 backdrop-blur-md md:hidden">
        <a
          href="#cakes"
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#4A2C2A]"
        >
          <CakeSlice className="h-4 w-4 text-[#B84560]" />
          Cakes
        </a>
        <a
          href="#loyalty"
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#4A2C2A]"
        >
          <Award className="h-4 w-4 text-[#B88332]" />
          Loyalty
        </a>
        <a
          href="#booking"
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#4A2C2A]"
        >
          <CalendarCheck className="h-4 w-4 text-[#1E8E3E]" />
          Book
        </a>
        <button
          type="button"
          onClick={() => setIsQrOpen(true)}
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#4A2C2A]"
        >
          <QrCode className="h-4 w-4 text-[#4A2C2A]" />
          QR
        </button>
      </nav>
    </div>
  )
}
