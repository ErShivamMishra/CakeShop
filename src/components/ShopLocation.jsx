import { MapPin, Phone, Clock, Camera, ExternalLink, QrCode } from 'lucide-react'
import { SHOP_INFO } from '../data/shopData'
import RevealOnScroll from './RevealOnScroll'

export default function ShopLocation({ onOpenQr }) {
  return (
    <section id="shop" className="bg-[#4A2C2A] py-10 text-[#F7EAD9] sm:py-12">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
        <RevealOnScroll direction="left" className="space-y-4 lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4A359]">
            Visit Our Bakery &amp; Live Counter
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            {SHOP_INFO.name} — {SHOP_INFO.subtitle}
          </h2>
          <p className="font-script text-xl text-[#F4B8C4]">
            &ldquo;{SHOP_INFO.wallQuote}&rdquo;
          </p>

          <div className="space-y-3 pt-2 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A359]" />
              <p className="text-[#F7EAD9]/90">{SHOP_INFO.address}</p>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 shrink-0 text-[#D4A359]" />
              <p className="text-[#F7EAD9]/90">{SHOP_INFO.timings}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-[#D4A359]" />
              {SHOP_INFO.phones.map((num) => (
                <a
                  key={num}
                  href={`tel:+91${num.replace(/\s+/g, '')}`}
                  className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  +91 {num}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <a
              href={SHOP_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4A359] px-5 py-2.5 text-xs font-bold text-[#3B2320] transition hover:bg-[#E4B872]"
            >
              Get Directions
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={SHOP_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <Camera className="h-3.5 w-3.5 text-[#F4B8C4]" />
              @{SHOP_INFO.instagramHandle}
            </a>
            <button
              type="button"
              onClick={onOpenQr}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A359]/50 px-5 py-2.5 text-xs font-semibold text-[#F6DFB9] transition hover:bg-white/10"
            >
              <QrCode className="h-3.5 w-3.5" />
              Show Counter QR
            </button>
          </div>
        </RevealOnScroll>

        <RevealOnScroll direction="right" delay={120} className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border-4 border-[#D4A359]/40 shadow-2xl">
            <img
              src="/images/shop-storefront.jpg"
              alt="Sugar House Cakes & More Storefront in Nani Daman"
              className="h-72 w-full object-cover object-top sm:h-80"
            />
          </div>
        </RevealOnScroll>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-center text-xs text-[#F7EAD9]/60 sm:px-6">
        © {new Date().getFullYear()} Sugar House — Cakes &amp; More... (Nani Daman). 100% Pure Veg
        Live Cake Shop.
      </div>
    </section>
  )
}
