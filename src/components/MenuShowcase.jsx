import { useState } from 'react'
import { Clock, ShoppingBag, Eye, X } from 'lucide-react'
import { HIGHLIGHTS, MENU_CATEGORIES, MENU_ITEMS } from '../data/shopData'
import { VegBadge } from './Navbar'
import RevealOnScroll from './RevealOnScroll'

export default function MenuShowcase({ onSelectCake }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedWeights, setSelectedWeights] = useState({})
  const [previewItem, setPreviewItem] = useState(null)

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory)

  const getWeight = (item) => selectedWeights[item.id] || item.weights[0]

  return (
    <section
      id="cakes"
      className="bg-transparent pb-10 pt-2 sm:pb-12 sm:pt-4"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#B84560]">
              Fresh From Our Live Counter
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#3B2320] sm:text-4xl">
              Signature Cakes &amp; Café Menu
            </h2>
          </div>
          <p className="max-w-sm text-xs text-[#7D5A54] sm:text-sm">
            Real creations from{' '}
            <span className="font-semibold text-[#4A2C2A]">@sugarhouse_livecake_daman</span>. Tap
            any cake to inspect or book!
          </p>
        </RevealOnScroll>

        {/* Instagram-Style Highlights Strip */}
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
          {HIGHLIGHTS.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setActiveCategory(h.filter)}
              className="flex shrink-0 items-center gap-2 rounded-full border border-[#EAD7C5] bg-[#FFF8F0] px-3.5 py-2 text-xs font-semibold text-[#4A2C2A] transition hover:-translate-y-0.5 hover:border-[#E87A90] hover:bg-[#FCEEEF]"
            >
              <span>{h.emoji}</span>
              <span>{h.label}</span>
            </button>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {MENU_CATEGORIES.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-[#4A2C2A] text-[#FFF8F0] shadow-sm'
                    : 'border border-[#E5D3C2] bg-white text-[#5C3A36] hover:border-[#4A2C2A]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item, idx) => {
            const currentWeight = getWeight(item)
            return (
              <RevealOnScroll key={item.id} delay={(idx % 4) * 80} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EADBC9] bg-white shadow-[0_14px_34px_-12px_rgba(74,44,42,0.14)] transition duration-300 hover:-translate-y-2 hover:border-[#D4A359]/60 hover:shadow-[0_22px_42px_-12px_rgba(74,44,42,0.22)]">
                <div
                  className="relative h-56 cursor-pointer overflow-hidden bg-[#F7ECE1]"
                  onClick={() => setPreviewItem(item)}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3">
                    <VegBadge label="Veg" />
                  </div>
                  <span className="absolute right-3 top-3 hidden h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#4A2C2A] opacity-0 shadow-sm backdrop-blur-sm transition group-hover:opacity-100 sm:flex">
                    <Eye className="h-4 w-4" />
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#3B2320]/85 px-2.5 py-1 text-[10px] font-semibold text-[#F6DFB9] backdrop-blur-sm">
                    {item.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#B84560]">
                    <Clock className="h-3 w-3" />
                    <span>{item.prepTime}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#3B2320]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#7D5A54]">
                    {item.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.weights.map((w) => {
                      const isSelected = currentWeight.label === w.label
                      return (
                        <button
                          key={w.label}
                          type="button"
                          onClick={() =>
                            setSelectedWeights((prev) => ({ ...prev, [item.id]: w }))
                          }
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                            isSelected
                              ? 'bg-[#4A2C2A] text-[#F6DFB9]'
                              : 'bg-[#FFF5EA] text-[#5C3A36] hover:bg-[#F3E2D0]'
                          }`}
                        >
                          {w.label}
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F4E9DE] pt-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#8C6D67]">
                        Est. Price
                      </span>
                      <p className="text-lg font-bold text-[#3B2320]">₹{currentWeight.price}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectCake(item.name, currentWeight.label)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E87A90] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#D15E76]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
              </RevealOnScroll>
            )
          })}
        </div>
      </div>

      {/* Luxury Quick-View Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative grid w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E5D3C2] bg-[#FFFDF9] shadow-2xl sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-1.5 text-[#4A2C2A] shadow-md hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="h-72 bg-[#F7ECE1] sm:h-full">
              <img
                src={previewItem.image}
                alt={previewItem.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6">
              <div>
                <VegBadge label="100% Pure Veg • Eggless" />
                <h3 className="mt-3 font-display text-2xl font-bold text-[#3B2320]">
                  {previewItem.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6B4B46]">
                  {previewItem.description}
                </p>

                <div className="mt-4 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D67]">
                    Available Weights
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {previewItem.weights.map((w) => {
                      const active = getWeight(previewItem).label === w.label
                      return (
                        <button
                          key={w.label}
                          type="button"
                          onClick={() =>
                            setSelectedWeights((prev) => ({ ...prev, [previewItem.id]: w }))
                          }
                          className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                            active
                              ? 'bg-[#4A2C2A] text-[#F6DFB9]'
                              : 'border border-[#E5D3C2] bg-white text-[#4A2C2A]'
                          }`}
                        >
                          {w.label} — ₹{w.price}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const w = getWeight(previewItem)
                  setPreviewItem(null)
                  onSelectCake(previewItem.name, w.label)
                }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#E87A90] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-[#D15E76]"
              >
                <ShoppingBag className="h-4 w-4" />
                Book This Cake (₹{getWeight(previewItem).price})
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
