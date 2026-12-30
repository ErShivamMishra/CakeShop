import { QRCodeSVG } from 'qrcode.react'
import { X, CakeSlice } from 'lucide-react'
import { SHOP_INFO } from '../data/shopData'

export default function QrModal({ isOpen, onClose }) {
  if (!isOpen) return null

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://sugarhouse-daman.vercel.app'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-3xl border-2 border-[#D4A359] bg-[#FFF8F0] p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#7D5A54] hover:bg-[#EFE2D5]"
          aria-label="Close QR modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#E87A90] bg-[#4A2C2A] text-[#F7C7D0]">
          <CakeSlice className="h-6 w-6" />
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold text-[#3B2320]">{SHOP_INFO.name}</h3>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B84560]">
          Scan for Menu • Loyalty Card • Booking
        </p>

        <div className="mx-auto mt-5 inline-block rounded-2xl border border-[#E5D3C2] bg-white p-4 shadow-sm">
          <QRCodeSVG value={currentUrl} size={184} fgColor="#4A2C2A" bgColor="#FFFFFF" level="M" />
        </div>

        <p className="mt-4 text-xs text-[#6B4B46]">
          Place this QR on the counter, cake boxes, &amp; loyalty cards.
        </p>
        <p className="mt-1 font-script text-lg text-[#B84560]">{SHOP_INFO.slogan}</p>
      </div>
    </div>
  )
}
