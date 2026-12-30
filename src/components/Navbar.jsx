import { useState } from 'react'
import { QrCode, Menu, X } from 'lucide-react'
import { SHOP_INFO } from '../data/shopData'

export function VegBadge({ label = '100% Pure Veg' }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-[#1E8E3E] ring-1 ring-emerald-200">
      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border border-[#1E8E3E] bg-white">
        <span className="h-1.5 w-1.5 rounded-full bg-[#1E8E3E]" />
      </span>
      {label}
    </span>
  )
}

export default function Navbar({ onOpenQr }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="relative z-40 text-[#FBF4EC]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pb-3 pt-4 sm:px-8 sm:pt-5">
        {/* Left Navigation (Desktop) */}
        <nav className="hidden items-center gap-6 text-xs font-medium tracking-wide text-[#EFE2D5] lg:flex">
          <a
            href="#top"
            className="border-b border-[#D4A359] pb-0.5 text-white transition hover:text-[#D4A359]"
          >
            Home
          </a>
          <a href="#cakes" className="transition hover:text-[#D4A359]">
            Cakes
          </a>
          <a href="#shop" className="transition hover:text-[#D4A359]">
            About
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-1.5 text-[#F6DFB9] hover:bg-white/10 lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Center Brand Logo sitting inside the Chocolate Ganache Band */}
        <a href="#top" className="flex flex-col items-center text-center">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="font-display text-base font-semibold uppercase tracking-[0.16em] text-[#FFFBF5] drop-shadow-sm sm:text-2xl sm:tracking-[0.26em]">
              Sugar House
            </span>
            <span
              className="flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border border-[#1E8E3E] bg-white shadow-sm sm:h-4 sm:w-4"
              title="100% Pure Veg"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#1E8E3E] sm:h-2 sm:w-2" />
            </span>
          </div>
          <span className="mt-0.5 text-[10px] font-normal tracking-wide text-[#E6D4C5] sm:text-[11px]">
            {SHOP_INFO.slogan}
          </span>
        </a>

        {/* Right Navigation (Desktop) */}
        <div className="hidden items-center gap-6 text-xs font-medium tracking-wide text-[#EFE2D5] lg:flex">
          <a href="#custom-cake" className="transition hover:text-[#D4A359]">
            Custom Cake
          </a>
          <a href="#loyalty" className="transition hover:text-[#D4A359]">
            Loyalty Card
          </a>
          <a href="#booking" className="transition hover:text-[#D4A359]">
            Contact Us
          </a>
          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-1 rounded-full border border-[#D4A359]/60 bg-black/20 px-3 py-1 text-[11px] font-semibold text-[#F6DFB9] backdrop-blur-sm transition hover:bg-black/35"
          >
            <QrCode className="h-3 w-3" />
            QR
          </button>
        </div>

        {/* Mobile QR Button */}
        <button
          type="button"
          onClick={onOpenQr}
          className="inline-flex items-center gap-1 rounded-full border border-[#D4A359]/60 bg-black/20 px-2.5 py-1.5 text-[11px] font-semibold text-[#F6DFB9] lg:hidden"
        >
          <QrCode className="h-3.5 w-3.5" />
          <span>QR</span>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mx-4 rounded-2xl border border-white/15 bg-[#361A13]/95 px-5 py-3 shadow-xl backdrop-blur-md lg:hidden">
          <div className="grid grid-cols-2 gap-2.5 text-xs font-medium text-[#F6EBDC]">
            <a href="#top" onClick={() => setMobileOpen(false)} className="py-1">
              Home
            </a>
            <a href="#cakes" onClick={() => setMobileOpen(false)} className="py-1">
              Cakes
            </a>
            <a href="#custom-cake" onClick={() => setMobileOpen(false)} className="py-1">
              Custom Cake
            </a>
            <a href="#loyalty" onClick={() => setMobileOpen(false)} className="py-1">
              Loyalty Card
            </a>
            <a href="#booking" onClick={() => setMobileOpen(false)} className="py-1">
              Contact / Book
            </a>
            <a href="#shop" onClick={() => setMobileOpen(false)} className="py-1">
              About Shop
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
