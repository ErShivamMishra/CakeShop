import { useState, useEffect } from 'react'
import { CalendarCheck, MessageCircle, CheckCircle2 } from 'lucide-react'
import { FLAVOUR_OPTIONS, SHOP_INFO } from '../data/shopData'
import RevealOnScroll from './RevealOnScroll'

export default function BookingSection({
  prefillCake,
  prefillWeight,
  prefillFlavour,
  prefillMessage,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    cake: prefillCake || 'Red Rose Wreath Ruffled Cake',
    flavour: prefillFlavour || FLAVOUR_OPTIONS[0],
    weight: prefillWeight || '1 kg',
    pickupType: 'Live Cake (Ready in 30 mins)',
    date: '',
    messageOnCake: prefillMessage || '',
  })
  const [submittedBooking, setSubmittedBooking] = useState(null)

  useEffect(() => {
    if (prefillCake) {
      setForm((prev) => ({
        ...prev,
        cake: prefillCake,
        weight: prefillWeight || prev.weight,
        flavour: prefillFlavour || prev.flavour,
        messageOnCake: prefillMessage !== undefined ? prefillMessage : prev.messageOnCake,
      }))
      setSubmittedBooking(null)
    }
  }, [prefillCake, prefillWeight, prefillFlavour, prefillMessage])

  const handleSubmit = (e) => {
    e.preventDefault()
    const bookingId = 'SH-' + Math.floor(1000 + Math.random() * 9000)
    setSubmittedBooking({ ...form, bookingId })
  }

  const buildWhatsAppUrl = (booking) => {
    const text = [
      `Hello Sugar House (Nani Daman)! 🎂`,
      `New Cake Booking (${booking.bookingId}):`,
      `• Name: ${booking.name}`,
      `• Phone: ${booking.phone}`,
      `• Cake: ${booking.cake}`,
      `• Flavour: ${booking.flavour}`,
      `• Weight: ${booking.weight}`,
      `• Type: ${booking.pickupType}`,
      booking.date ? `• Date: ${booking.date}` : null,
      booking.messageOnCake ? `• Message on Cake: "${booking.messageOnCake}"` : null,
    ]
      .filter(Boolean)
      .join('\n')

    return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`
  }

  return (
    <section id="booking" className="border-t border-[#E6DDD0] bg-[#F8F4E9] py-10 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <RevealOnScroll className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B84560]">
            Live &amp; Custom Orders
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#3B2320] sm:text-4xl">
            Book Your Fresh Eggless Cake
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-xs text-[#7D5A54] sm:text-sm">
            Reserve a 30-minute Live Cake or schedule a custom 2-tier celebration cake. Instant
            confirmation via WhatsApp.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={120}>
        <div className="mt-7 rounded-3xl border border-[#EAD7C5] bg-white p-6 shadow-lg sm:p-8">
          {submittedBooking ? (
            <div className="space-y-4 py-4 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#1E8E3E]" />
              <div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#1E8E3E]">
                  Booking ID: {submittedBooking.bookingId}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#3B2320]">
                  Cake Request Ready!
                </h3>
                <p className="mt-1 text-sm text-[#6B4B46]">
                  {submittedBooking.cake} ({submittedBooking.weight}) • {submittedBooking.flavour}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(submittedBooking)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#1EBE5D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Confirm on WhatsApp (99255 85737)
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedBooking(null)}
                  className="rounded-full border border-[#D9C2AF] px-5 py-3 text-xs font-semibold text-[#4A2C2A] hover:bg-[#FFF5EA]"
                >
                  Book Another Cake
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4A2C2A]">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priya Patel"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A2C2A]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4A2C2A]">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A2C2A]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4A2C2A]">
                  Selected Cake / Design
                </label>
                <input
                  type="text"
                  required
                  value={form.cake}
                  onChange={(e) => setForm({ ...form, cake: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A2C2A]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4A2C2A]">
                  Flavour (100% Eggless)
                </label>
                <select
                  value={form.flavour}
                  onChange={(e) => setForm({ ...form, flavour: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A2C2A]"
                >
                  {FLAVOUR_OPTIONS.map((flav) => (
                    <option key={flav} value={flav}>
                      {flav}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4A2C2A]">Weight</label>
                <select
                  value={form.weight}
                  onChange={(e) => setForm({ ...form, weight: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A2C2A]"
                >
                  {['500g', '1 kg', '1.5 kg', '2 kg', '3 kg+'].map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4A2C2A]">
                  Pickup / Prep Slot
                </label>
                <select
                  value={form.pickupType}
                  onChange={(e) => setForm({ ...form, pickupType: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A2C2A]"
                >
                  <option>Live Cake (Ready in 30 mins)</option>
                  <option>Same Day Pickup</option>
                  <option>Advance Custom Order</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4A2C2A]">
                  Pickup Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A2C2A]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#4A2C2A]">
                  Message on Cake
                </label>
                <input
                  type="text"
                  placeholder="e.g. Happy Birthday Aarav!"
                  value={form.messageOnCake}
                  onChange={(e) => setForm({ ...form, messageOnCake: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A2C2A]"
                />
              </div>

              <div className="pt-2 sm:col-span-2">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4A2C2A] px-6 py-3.5 text-sm font-bold text-[#FFF8F0] shadow-md transition hover:bg-[#361F1D]"
                >
                  <CalendarCheck className="h-4 w-4 text-[#D4A359]" />
                  Book Cake &amp; Generate WhatsApp Order
                </button>
              </div>
            </form>
          )}
        </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
