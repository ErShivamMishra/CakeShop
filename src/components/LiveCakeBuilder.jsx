import { useState } from 'react'
import { Sparkles, Wand2, ArrowRight } from 'lucide-react'
import { FLAVOUR_OPTIONS } from '../data/shopData'
import { VegBadge } from './Navbar'
import RevealOnScroll from './RevealOnScroll'

const FROSTINGS = [
  { id: 'vanilla', name: 'Vanilla Cloud', body: '#FFFDF9', rim: '#F2E3D0', drip: '#D4A359', text: '#4A2C2A' },
  { id: 'rose', name: 'Strawberry Blush', body: '#FADADD', rim: '#E87A90', drip: '#B84560', text: '#4A2C2A' },
  { id: 'choco', name: 'Dutch Chocolate', body: '#5C3A31', rim: '#3D231D', drip: '#261410', text: '#F7EAD9' },
  { id: 'pastel', name: 'Sky Pastel', body: '#DFF0FA', rim: '#9CCCEB', drip: '#FFFFFF', text: '#2B4A63' },
  { id: 'redvelvet', name: 'Royal Red Rose', body: '#FFF5F6', rim: '#D9384D', drip: '#B81D33', text: '#4A2C2A' },
]

const TOPPERS = [
  { id: 'Happy Birthday', label: '🎂 Happy Birthday', badge: 'Happy Birthday' },
  { id: 'Happy Anniversary', label: '💍 Anniversary', badge: 'Happy Anniversary' },
  { id: 'Fresh Red Roses', label: '🌹 Fresh Roses', badge: 'Rose Crown' },
  { id: 'Butterflies & Pearls', label: '🦋 Butterflies', badge: '3D Butterflies' },
]

const WEIGHT_PRICES = [
  { label: '500g', base: 520 },
  { label: '1 kg', base: 950 },
  { label: '1.5 kg', base: 1400 },
  { label: '2 kg', base: 1850 },
]

export default function LiveCakeBuilder({ onBookCustomCake }) {
  const [frosting, setFrosting] = useState(FROSTINGS[1])
  const [flavour, setFlavour] = useState(FLAVOUR_OPTIONS[0])
  const [weight, setWeight] = useState(WEIGHT_PRICES[1])
  const [topper, setTopper] = useState(TOPPERS[0])
  const [cakeMessage, setCakeMessage] = useState('Happy Birthday!')

  const handleBook = () => {
    const summary = `Custom Live Cake (${frosting.name} • ${topper.badge})`
    onBookCustomCake(summary, weight.label, flavour, cakeMessage)
  }

  return (
    <section
      id="custom-cake"
      className="border-t border-[#E6DDD0] bg-[#F8F4E9] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEEEF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#B84560]">
              <Wand2 className="h-3.5 w-3.5" />
              Interactive Live Cake Studio
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#3B2320] sm:text-4xl">
              Design Your Live Cake in 30 Seconds
            </h2>
          </div>
          <VegBadge label="100% Eggless • Freshly Frosted" />
        </div>
        </RevealOnScroll>

        <RevealOnScroll delay={120}>
        <div className="mt-7 grid items-center gap-8 rounded-3xl border border-[#EAD7C5] bg-white p-6 shadow-xl sm:p-8 lg:grid-cols-12">
          {/* Live Interactive Cake Stage */}
          <div className="relative flex flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-[#FFF5EA] to-[#F7E7D7] p-5 pt-12 sm:p-8 lg:col-span-5">
            <div className="absolute left-4 top-3.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#4A2C2A] shadow-sm">
              ⚡ Ready in 30 mins
            </div>

            {/* Topper Tag */}
            <div className="animate-float-slow mb-2 rounded-full border border-[#D4A359] bg-[#4A2C2A] px-4 py-1 text-xs font-bold text-[#F6DFB9] shadow-md">
              {topper.label}
            </div>

            {/* Cake Body */}
            <div className="relative mt-1 flex flex-col items-center">
              {/* Top Icing Layer */}
              <div
                className="relative z-10 flex h-24 w-48 items-center justify-center rounded-t-[2.2rem] border-x-2 border-t-2 px-4 text-center shadow-inner transition-colors duration-300 sm:w-64"
                style={{
                  backgroundColor: frosting.body,
                  borderColor: frosting.rim,
                }}
              >
                {/* Drip accents */}
                <div className="absolute -bottom-3 inset-x-4 flex justify-between">
                  {[18, 28, 16, 26, 20, 24].map((h, i) => (
                    <span
                      key={i}
                      className="w-4 rounded-b-full transition-colors duration-300"
                      style={{ height: `${h}px`, backgroundColor: frosting.drip }}
                    />
                  ))}
                </div>

                <p
                  className="font-script text-xl font-bold leading-tight transition-colors duration-300 sm:text-2xl"
                  style={{ color: frosting.text }}
                >
                  {cakeMessage || 'Sweet Moments'}
                </p>
              </div>

              {/* Lower Cake Tier */}
              <div
                className="h-14 w-48 rounded-b-2xl border-x-2 border-b-2 shadow-md transition-colors duration-300 sm:h-16 sm:w-64"
                style={{
                  backgroundColor: frosting.body,
                  borderColor: frosting.rim,
                  filter: 'brightness(0.97)',
                }}
              />

              {/* Gold Cake Board */}
              <div className="mt-1 h-3 w-56 rounded-full bg-gradient-to-r from-[#B88332] via-[#E5BE7D] to-[#B88332] shadow-md sm:w-72" />
            </div>

            <div className="mt-6 flex w-full items-center justify-between rounded-2xl bg-white/85 px-4 py-3 backdrop-blur-sm">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D67]">
                  Estimated Live Price
                </p>
                <p className="font-display text-2xl font-bold text-[#3B2320]">₹{weight.base}</p>
              </div>
              <span className="rounded-full bg-[#4A2C2A]/10 px-3 py-1 text-xs font-semibold text-[#4A2C2A]">
                {weight.label} • {frosting.name}
              </span>
            </div>
          </div>

          {/* Interactive Controls */}
          <div className="space-y-5 lg:col-span-7">
            {/* 1. Frosting Color */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7D5A54]">
                1. Choose Frosting &amp; Look
              </label>
              <div className="mt-2 flex flex-wrap gap-2.5">
                {FROSTINGS.map((f) => {
                  const active = frosting.id === f.id
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFrosting(f)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                        active
                          ? 'border-[#4A2C2A] bg-[#4A2C2A] text-[#FFF8F0] shadow-sm'
                          : 'border-[#E5D3C2] bg-[#FFFDF9] text-[#4A2C2A] hover:border-[#4A2C2A]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: f.rim }}
                      />
                      {f.name}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 2. Topper */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7D5A54]">
                2. Pick Topper Style
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TOPPERS.map((t) => {
                  const active = topper.id === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTopper(t)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        active
                          ? 'border-[#E87A90] bg-[#FCEEEF] text-[#B84560]'
                          : 'border-[#E5D3C2] bg-white text-[#5C3A36] hover:border-[#E87A90]'
                      }`}
                    >
                      {t.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 3. Flavour & Weight */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#7D5A54]">
                  3. Eggless Flavour
                </label>
                <select
                  value={flavour}
                  onChange={(e) => setFlavour(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm font-medium text-[#3B2320] outline-none focus:border-[#4A2C2A]"
                >
                  {FLAVOUR_OPTIONS.map((flav) => (
                    <option key={flav} value={flav}>
                      {flav}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#7D5A54]">
                  4. Weight
                </label>
                <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                  {WEIGHT_PRICES.map((w) => {
                    const active = weight.label === w.label
                    return (
                      <button
                        key={w.label}
                        type="button"
                        onClick={() => setWeight(w)}
                        className={`rounded-xl py-2.5 text-xs font-bold transition ${
                          active
                            ? 'bg-[#4A2C2A] text-[#F6DFB9]'
                            : 'border border-[#E5D3C2] bg-[#FFFDF9] text-[#5C3A36]'
                        }`}
                      >
                        {w.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* 5. Custom Message */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7D5A54]">
                5. Message on Cake (Live Preview)
              </label>
              <input
                type="text"
                maxLength={28}
                placeholder="Write name or wish..."
                value={cakeMessage}
                onChange={(e) => setCakeMessage(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-4 py-2.5 text-sm font-medium text-[#3B2320] outline-none focus:border-[#4A2C2A]"
              />
            </div>

            <button
              type="button"
              onClick={handleBook}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4A2C2A] to-[#6B3E3B] px-6 py-3.5 text-sm font-bold text-[#FFF8F0] shadow-lg transition hover:-translate-y-0.5"
            >
              <Sparkles className="h-4 w-4 text-[#D4A359]" />
              Book This Custom Cake (₹{weight.base})
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
