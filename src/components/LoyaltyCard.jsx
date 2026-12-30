import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import {
  Stamp,
  Lock,
  LogOut,
  Gift,
  Sparkles,
  Mail,
  CheckCircle2,
  RotateCw,
  CakeSlice,
} from 'lucide-react'
import { SHOP_INFO } from '../data/shopData'
import { VegBadge } from './Navbar'
import RevealOnScroll from './RevealOnScroll'

const STORAGE_PREFIX = 'sugarhouse_loyalty_'

function getStoredUser(email) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + email.toLowerCase())
    return raw ? JSON.parse(raw) : { email: email.toLowerCase(), stamps: 3, redeemedCount: 0 }
  } catch {
    return { email: email.toLowerCase(), stamps: 3, redeemedCount: 0 }
  }
}

function saveStoredUser(data) {
  try {
    localStorage.setItem(STORAGE_PREFIX + data.email.toLowerCase(), JSON.stringify(data))
  } catch {
    // ignore storage errors
  }
}

export default function LoyaltyCard() {
  const [activeEmail, setActiveEmail] = useState(() => {
    try {
      return localStorage.getItem('sugarhouse_active_gmail') || ''
    } catch {
      return ''
    }
  })
  const [emailInput, setEmailInput] = useState('')
  const [userData, setUserData] = useState(null)
  const [showPinBox, setShowPinBox] = useState(false)
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState('')
  const [isFlipped, setIsFlipped] = useState(false)

  useEffect(() => {
    if (activeEmail) {
      setUserData(getStoredUser(activeEmail))
      try {
        localStorage.setItem('sugarhouse_active_gmail', activeEmail)
      } catch {
        // ignore
      }
    } else {
      setUserData(null)
    }
  }, [activeEmail])

  const handleSignIn = (e) => {
    e.preventDefault()
    const trimmed = emailInput.trim().toLowerCase()
    if (!trimmed || !trimmed.includes('@')) return
    setActiveEmail(trimmed)
    setEmailInput('')
    setIsFlipped(false)
  }

  const handleQuickDemoGmail = () => {
    setActiveEmail('daman.foodie@gmail.com')
    setIsFlipped(false)
  }

  const handleLogout = () => {
    setActiveEmail('')
    setShowPinBox(false)
    setPinInput('')
    setPinError('')
    try {
      localStorage.removeItem('sugarhouse_active_gmail')
    } catch {
      // ignore
    }
  }

  const handleAddStamp = (e) => {
    e.preventDefault()
    if (pinInput.trim() !== SHOP_INFO.staffDemoPin) {
      setPinError(`Invalid Staff PIN (Demo PIN: ${SHOP_INFO.staffDemoPin})`)
      return
    }
    if (!userData) return
    const nextStamps = Math.min(10, userData.stamps + 1)
    const updated = { ...userData, stamps: nextStamps }
    setUserData(updated)
    saveStoredUser(updated)
    setPinInput('')
    setPinError('')
    setShowPinBox(false)
    setIsFlipped(false)

    if (nextStamps === 10) {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
      })
    }
  }

  const handleRedeem = () => {
    if (!userData) return
    const updated = {
      ...userData,
      stamps: 0,
      redeemedCount: (userData.redeemedCount || 0) + 1,
    }
    setUserData(updated)
    saveStoredUser(updated)
  }

  const stamps = userData?.stamps || 0
  const isRewardUnlocked = stamps >= 10

  return (
    <section id="loyalty" className="border-t border-[#E6DDD0] bg-[#F8F4E9] py-10 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <RevealOnScroll className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B84560]">
            3D Digital Twin of Your Shop Card
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#3B2320] sm:text-4xl">
            Sugar House Loyalty Card
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs text-[#7D5A54] sm:text-sm">
            Sign in with your <strong>Gmail</strong> so your stamps stay synced across visits.
            Collect 10 stamps &amp; unlock <strong>Flat 20% OFF</strong>!
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={120}>
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-12">
          {/* 3D Flippable Physical-to-Digital Loyalty Card */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-[#7D5A54]">
                {isFlipped ? 'Viewing: Front Brand Card' : 'Viewing: 10-Stamp Reward Side'}
              </span>
              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D9C2AF] bg-white px-3.5 py-1.5 text-xs font-bold text-[#4A2C2A] shadow-sm transition hover:border-[#4A2C2A]"
              >
                <RotateCw className="h-3.5 w-3.5 text-[#B84560]" />
                Flip Card
              </button>
            </div>

            <div
              className="perspective-1000 cursor-pointer"
              onClick={() => setIsFlipped((prev) => !prev)}
              title="Click to flip card"
            >
              <div
                className={`preserve-3d relative grid transition-transform duration-700 ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* SIDE A: 10-Stamp Chocolate & Gold Card */}
                <div className="backface-hidden loyalty-card-bg col-start-1 row-start-1 overflow-hidden rounded-3xl border-2 border-[#D4A359]/70 p-4 text-[#F7EAD9] shadow-2xl sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-wide text-[#D4A359] sm:text-3xl">
                        LOYALTY CARD
                      </h3>
                      <p className="font-script text-base text-[#F7EAD9]/90 sm:text-lg">
                        Get 1 Stamp on every purchase
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#D4A359]/40 bg-[#3B2320]/80 px-2.5 py-1 text-right sm:px-3 sm:py-1.5">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-[#D4A359] sm:text-[10px]">
                        Progress
                      </p>
                      <p className="text-sm font-bold text-white sm:text-base">
                        {activeEmail ? `${stamps} / 10` : 'Sign In'}
                      </p>
                    </div>
                  </div>

                  {/* 10 Stamp Circles */}
                  <div className="my-5 grid grid-cols-5 gap-2 sm:my-6 sm:gap-4">
                    {Array.from({ length: 10 }).map((_, idx) => {
                      const filled = activeEmail && idx < stamps
                      return (
                        <div
                          key={idx}
                          className={`flex aspect-square flex-col items-center justify-center rounded-full border-2 transition-all duration-300 ${
                            filled
                              ? 'scale-105 border-[#D4A359] bg-[#FFF8F0] text-[#4A2C2A] shadow-md'
                              : 'border-white/40 bg-white/95 text-[#C7B3A3]'
                          }`}
                        >
                          {filled ? (
                            <>
                              <Stamp className="h-4 w-4 text-[#B84560] sm:h-6 sm:w-6" />
                              <span className="mt-0.5 hidden text-[9px] font-bold uppercase tracking-tighter text-[#4A2C2A] sm:block">
                                Stamped
                              </span>
                            </>
                          ) : (
                            <span className="text-[11px] font-bold text-[#B89F8E] sm:text-xs">
                              {idx + 1}
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  <div className="flex flex-col justify-between gap-2 border-t border-[#D4A359]/30 pt-4 sm:flex-row sm:items-end">
                    <p className="font-script text-base text-[#F7EAD9]/90 sm:text-lg">
                      {SHOP_INFO.loyaltyQuote}
                    </p>
                    <div className="text-left sm:text-right">
                      <p className="text-sm font-bold tracking-wide text-[#D4A359] sm:text-base">
                        10 STAMPS 20% OFF
                      </p>
                      <p className="text-[11px] text-[#F7EAD9]/80">on your next purchase</p>
                    </div>
                  </div>
                </div>

                {/* SIDE B: Exact Front Card Replica */}
                <div className="backface-hidden rotate-y-180 loyalty-front-bg col-start-1 row-start-1 flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#E87A90]/60 p-4 text-[#4A2C2A] shadow-2xl sm:p-8">
                  <div className="flex items-start justify-between">
                    <VegBadge label="100% Pure Veg" />
                    <span className="rounded-full bg-[#4A2C2A] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F6DFB9] sm:text-[11px]">
                      Live Cake
                    </span>
                  </div>

                  <div className="my-4 flex flex-col items-center text-center sm:my-5">
                    <div className="rounded-3xl border-4 border-[#E87A90] bg-[#E8F4FA] px-6 py-3 shadow-md sm:px-8 sm:py-4">
                      <CakeSlice className="mx-auto mb-1 h-6 w-6 text-[#D4A359] sm:h-7 sm:w-7" />
                      <h4 className="font-display text-xl font-bold text-[#4A2C2A] sm:text-3xl">
                        Sugar House
                      </h4>
                      <p className="text-[11px] font-semibold text-[#B84560] sm:text-xs">
                        Cakes &amp; More...
                      </p>
                    </div>
                    <p className="mt-3 font-script text-xl text-[#6B4B46] sm:mt-4 sm:text-2xl">
                      {SHOP_INFO.slogan}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D9C2AF] pt-4 text-[11px] font-semibold text-[#5C3A36]">
                    <span>• CAKES • PASTRIES • BISCUITS</span>
                    <span>Opp. Naaz Studio, JT Road, Nani Daman</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gmail Sign-In & Staff Stamp Panel */}
          <div
            className="rounded-3xl border border-[#E8D7C7] bg-white p-6 shadow-md lg:col-span-5"
            onClick={(e) => e.stopPropagation()}
          >
            {!activeEmail ? (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FCEEEF] px-3 py-1 text-xs font-semibold text-[#B84560]">
                  <Mail className="h-3.5 w-3.5" />
                  Sync with Same Gmail
                </div>
                <h3 className="font-display text-xl font-bold text-[#3B2320]">
                  Sign in to view your stamps
                </h3>
                <p className="text-xs leading-relaxed text-[#7D5A54]">
                  Use the same Gmail every time you scan our shop QR. Your stamps are saved
                  automatically.
                </p>

                <button
                  type="button"
                  onClick={handleQuickDemoGmail}
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#D9C2AF] bg-[#FFF8F0] px-4 py-3 text-sm font-semibold text-[#3B2320] transition hover:border-[#4A2C2A] hover:bg-[#FAF0E1]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-[#DB4437] shadow-sm">
                    G
                  </span>
                  Continue with Demo Gmail
                </button>

                <div className="relative flex items-center py-1">
                  <div className="flex-grow border-t border-[#EFE2D5]" />
                  <span className="mx-3 shrink text-[11px] font-medium text-[#9A7B74]">
                    or enter your Gmail
                  </span>
                  <div className="flex-grow border-t border-[#EFE2D5]" />
                </div>

                <form onSubmit={handleSignIn} className="space-y-2.5">
                  <input
                    type="email"
                    required
                    placeholder="yourname@gmail.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DFCBB9] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#3B2320] outline-none focus:border-[#4A2C2A]"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#4A2C2A] px-4 py-2.5 text-sm font-semibold text-[#FFF8F0] transition hover:bg-[#361F1D]"
                  >
                    Open My Loyalty Card
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-[#F2E6DA] pb-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C6D67]">
                      Signed in as
                    </p>
                    <p className="truncate text-sm font-bold text-[#3B2320]">{activeEmail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E5D3C2] px-2.5 py-1.5 text-xs font-semibold text-[#6B4B46] hover:bg-[#FFF5EA]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Switch
                  </button>
                </div>

                {isRewardUnlocked ? (
                  <div className="rounded-2xl border border-[#D4A359] bg-[#FFF6E5] p-4 text-center">
                    <Gift className="mx-auto h-8 w-8 text-[#B88332]" />
                    <h4 className="mt-2 font-display text-lg font-bold text-[#3B2320]">
                      20% OFF Unlocked!
                    </h4>
                    <p className="mt-1 text-xs text-[#6B4B46]">
                      Show code <strong className="text-[#B84560]">SUGAR20</strong> at the Nani
                      Daman counter.
                    </p>
                    <button
                      type="button"
                      onClick={handleRedeem}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#4A2C2A] px-4 py-2 text-xs font-semibold text-[#F6DFB9]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mark Redeemed &amp; Start New Card
                    </button>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#FFF8F0] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#5C3A36]">
                        Stamps needed for 20% OFF
                      </span>
                      <span className="rounded-full bg-[#E87A90]/15 px-2.5 py-0.5 text-xs font-bold text-[#B84560]">
                        {10 - stamps} more to go
                      </span>
                    </div>
                    <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-[#EAD7C5]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#D4A359] to-[#E87A90] transition-all duration-500"
                        style={{ width: `${(stamps / 10) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                {!isRewardUnlocked && (
                  <div className="pt-1">
                    {!showPinBox ? (
                      <button
                        type="button"
                        onClick={() => setShowPinBox(true)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#D4A359] bg-[#FFFDF9] px-4 py-3 text-xs font-bold text-[#4A2C2A] transition hover:bg-[#FAF0E1]"
                      >
                        <Lock className="h-3.5 w-3.5 text-[#B88332]" />
                        Add +1 Stamp (Shop Staff PIN)
                      </button>
                    ) : (
                      <form
                        onSubmit={handleAddStamp}
                        className="space-y-2 rounded-2xl border border-[#E5D3C2] bg-[#FFF8F0] p-3"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#4A2C2A]">
                            Enter Staff PIN to Stamp
                          </span>
                          <span className="text-[11px] text-[#8C6D67]">
                            Demo PIN: <strong>{SHOP_INFO.staffDemoPin}</strong>
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            placeholder="4-digit PIN"
                            value={pinInput}
                            onChange={(e) => {
                              setPinInput(e.target.value)
                              setPinError('')
                            }}
                            className="w-full rounded-lg border border-[#D9C2AF] bg-white px-3 py-2 text-sm outline-none focus:border-[#4A2C2A]"
                          />
                          <button
                            type="submit"
                            className="shrink-0 rounded-lg bg-[#4A2C2A] px-4 py-2 text-xs font-bold text-[#F6DFB9]"
                          >
                            +1 Stamp
                          </button>
                        </div>
                        {pinError && <p className="text-[11px] text-red-600">{pinError}</p>}
                      </form>
                    )}
                  </div>
                )}

                <p className="flex items-center gap-1.5 text-[11px] text-[#8C6D67]">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D4A359]" />
                  <span>
                    Demo mode stores stamps per Gmail locally; production connects to Firebase Google
                    Sign-In.
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
