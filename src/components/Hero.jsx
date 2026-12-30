import { useState, useEffect } from 'react'
import {
  Sparkles,
  MapPin,
  Award,
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
} from 'lucide-react'
import { SHOP_INFO } from '../data/shopData'
import { VegBadge } from './Navbar'

const HERO_SLIDES = [
  {
    image: '/images/cake-rose-wreath.jpg',
    title: 'Red Rose Wreath Ruffled Cake',
    subtitle: 'Signature Live Cake • 30 mins',
    weight: '1 kg',
    price: '₹980',
  },
  {
    image: '/images/cake-pink-butterfly.jpg',
    title: '2-Tier Pink Fairy & Butterfly',
    subtitle: 'Celebration Special • Eggless',
    weight: '1.5 kg',
    price: '₹1,550',
  },
  {
    image: '/images/cake-princess-unicorn.jpg',
    title: 'Princess & Unicorn Rainbow',
    subtitle: 'Kids Favourite • Custom Theme',
    weight: '1 kg',
    price: '₹1,050',
  },
  {
    image: '/images/cake-space-astronaut.jpg',
    title: 'Space & Astronaut Galaxy',
    subtitle: 'Custom Theme • Fresh Cream',
    weight: '1 kg',
    price: '₹1,100',
  },
  {
    image: '/images/cake-white-gown.jpg',
    title: 'White Ribbon Dress Gown',
    subtitle: 'Trending • 182+ Likes',
    weight: '1 kg',
    price: '₹1,150',
  },
]

export default function Hero({ onBookSlide }) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  )

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const current = HERO_SLIDES[slideIdx]
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)

  return (
    <section id="top" className="relative pb-4 pt-3 sm:pb-10 sm:pt-8">
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-6 px-4 sm:gap-8 sm:px-6 lg:grid-cols-12">
        {/* Left Luxury Editorial Copy */}
        <div className="space-y-4 text-center text-[#FBF4EC] sm:space-y-5 lg:col-span-6 lg:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <VegBadge label="100% Pure Veg • Eggless" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A359]/45 bg-black/25 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#F6DFB9] backdrop-blur-sm sm:text-[11px]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#34D399]" />
              Opening Shortly: 2nd Outlet
            </span>
          </div>

          <div className="space-y-1.5 sm:space-y-2.5">
            <p className="font-script text-xl text-[#F7B2C2] sm:text-3xl">
              {SHOP_INFO.slogan}
            </p>
            <h1 className="font-display text-[1.95rem] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Fresh Live Cakes,{' '}
              <span className="bg-gradient-to-r from-[#F6DFB9] via-[#E6B872] to-[#D4A359] bg-clip-text text-transparent">
                Made Right Before Your Eyes.
              </span>
            </h1>
          </div>

          <p className="mx-auto max-w-lg text-xs leading-relaxed text-[#EAD8CA] sm:text-base lg:mx-0">
            Artisanal 2-tier celebration cakes, Bento &amp; Rose cakes, warm Molten Cookies &amp;
            Waffles — crafted fresh at Nani Daman&apos;s favourite patisserie.
          </p>

          <div className="flex flex-col items-center gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3 lg:justify-start">
            <a
              href="#cakes"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E6B872] to-[#D4A359] px-6 py-3 text-xs font-bold text-[#2F150F] shadow-[0_10px_25px_-5px_rgba(212,163,89,0.5)] transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto sm:px-7 sm:py-3.5 sm:text-sm"
            >
              Explore Cakes &amp; Menu
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#loyalty"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F6DFB9]/40 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:w-auto sm:py-3.5 sm:text-sm"
            >
              <Award className="h-4 w-4 text-[#D4A359]" />
              My Loyalty Card
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-[11px] font-medium text-[#DFC8B6] sm:text-xs lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E87A90]" />
              Opp. Naaz Studio, JT Road, Nani Daman
            </span>
            <a
              href={SHOP_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#F6DFB9] underline decoration-[#D4A359]/60 underline-offset-4 hover:text-white"
            >
              <Camera className="h-3.5 w-3.5 text-[#F7B2C2]" />
              @{SHOP_INFO.instagramHandle} ({SHOP_INFO.followers})
            </a>
          </div>
        </div>

        {/* Right: Rounded 3D Orbital Cake Rotation Slider */}
        <div className="relative flex flex-col items-center lg:col-span-6">
          {/* Glowing Golden Orbital Ring */}
          <div className="perspective-1000 relative flex h-[260px] w-full max-w-[340px] items-center justify-center overflow-hidden sm:h-[390px] sm:max-w-[460px] sm:overflow-visible">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full border border-[#D4A359]/30 bg-radial from-[#D4A359]/15 via-transparent to-transparent shadow-[0_0_80px_rgba(212,163,89,0.18)] sm:h-80 sm:w-80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 h-16 w-64 rounded-[100%] border border-[#D4A359]/35 bg-gradient-to-b from-transparent to-black/25 sm:bottom-12 sm:h-24 sm:w-96"
            />

            {/* Orbiting Real Photo Cakes in Rounded Circular Rotation */}
            {HERO_SLIDES.map((slide, idx) => {
              const total = HERO_SLIDES.length
              let offset = (idx - slideIdx + total) % total
              if (offset > total / 2) offset -= total

              const angleRad = (offset * 2 * Math.PI) / total
              const radiusX = isMobile ? 88 : 145
              const radiusY = isMobile ? 20 : 34
              const tx = Math.sin(angleRad) * radiusX
              const ty = (1 - Math.cos(angleRad)) * radiusY - (isMobile ? 6 : 12)
              const isCenter = offset === 0
              const scale = isCenter ? 1.05 : Math.abs(offset) === 1 ? 0.56 : 0.34
              const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.55 : 0.15
              const zIndex = isCenter ? 30 : Math.abs(offset) === 1 ? 20 : 10

              return (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  style={{
                    transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                  className="absolute flex cursor-pointer items-center justify-center transition-all duration-700 ease-out focus:outline-none"
                  aria-label={`Select ${slide.title}`}
                >
                  <div
                    className={`relative h-40 w-40 overflow-hidden rounded-full border-4 shadow-[0_20px_40px_rgba(12,4,2,0.65)] sm:h-64 sm:w-64 ${
                      isCenter
                        ? 'animate-float-slow border-[#E6B872] ring-4 ring-[#D4A359]/25'
                        : 'border-[#D4A359]/50'
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25" />
                  </div>
                </button>
              )
            })}

            {/* Left / Right Circular Navigation Arrows */}
            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-0 top-1/2 z-40 -translate-y-1/2 rounded-full border border-[#D4A359]/40 bg-[#2E130C]/80 p-2.5 text-[#F6DFB9] backdrop-blur-md transition hover:bg-[#D4A359] hover:text-[#2E130C]"
              aria-label="Previous 3D cake"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-0 top-1/2 z-40 -translate-y-1/2 rounded-full border border-[#D4A359]/40 bg-[#2E130C]/80 p-2.5 text-[#F6DFB9] backdrop-blur-md transition hover:bg-[#D4A359] hover:text-[#2E130C]"
              aria-label="Next 3D cake"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Active Cake Luxury Caption Pill */}
          <div className="relative z-30 -mt-2 flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border border-[#D4A359]/40 bg-[#2E130C]/85 px-4 py-3 text-white shadow-2xl backdrop-blur-md">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#D4A359]">
                <Sparkles className="h-3 w-3" />
                <span>{current.subtitle}</span>
              </div>
              <p className="truncate font-display text-base font-bold text-white">
                {current.title}
              </p>
              <p className="text-[11px] text-[#E6D4C5]">
                {current.weight} • <strong className="text-[#F6DFB9]">{current.price}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onBookSlide(current.title, current.weight)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E87A90] to-[#D15E76] px-4 py-2 text-xs font-bold text-white shadow-md transition hover:brightness-110"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Book
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
