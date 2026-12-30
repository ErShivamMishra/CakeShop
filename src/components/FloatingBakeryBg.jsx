export default function FloatingBakeryBg({ variant = 'hero' }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 3D Chocolate Square Top-Left */}
      <div
        className={`choco-3d animate-float-slow absolute rounded-xl border border-[#8A5645]/40 ${
          variant === 'hero'
            ? 'left-[4%] top-[12%] h-12 w-12 rotate-12 opacity-85 sm:h-16 sm:w-16'
            : 'left-[3%] top-[8%] h-11 w-11 rotate-12 opacity-40 sm:h-14 sm:w-14'
        }`}
      >
        <div className="m-2 h-full w-full rounded-lg border border-white/10" />
      </div>

      {/* 3D Chocolate Truffle Sphere */}
      <div
        className={`truffle-3d animate-float-reverse absolute rounded-full ${
          variant === 'hero'
            ? 'right-[6%] top-[10%] h-10 w-10 opacity-90 sm:h-14 sm:w-14'
            : 'right-[4%] top-[14%] h-12 w-12 opacity-35'
        }`}
      />

      {/* 3D Strawberry Macaron / Cream Disc */}
      <div
        className={`animate-float-slow absolute flex flex-col items-center justify-center rounded-full shadow-lg ${
          variant === 'hero'
            ? 'left-[42%] bottom-[8%] h-11 w-11 opacity-80 sm:h-14 sm:w-14'
            : 'left-[8%] bottom-[12%] h-12 w-12 opacity-45'
        }`}
        style={{
          background: 'radial-gradient(circle at 30% 30%, #FFD6DF 0%, #E87A90 65%, #B84560 100%)',
          animationDelay: '1.2s',
        }}
      >
        <div className="h-1.5 w-8 rounded-full bg-white/75" />
      </div>

      {/* 3D Gold Sugar Pearls */}
      <div
        className="pearl-3d animate-float-reverse absolute left-[20%] top-[68%] h-5 w-5 rounded-full opacity-80"
        style={{ animationDelay: '0.6s' }}
      />
      <div
        className="pearl-3d animate-float-slow absolute right-[18%] bottom-[18%] h-6 w-6 rounded-full opacity-75"
        style={{ animationDelay: '1.8s' }}
      />

      {/* 3D Tilted Chocolate Bar Piece Bottom-Right */}
      <div
        className={`choco-3d animate-float-reverse absolute rounded-xl border border-[#8A5645]/40 ${
          variant === 'hero'
            ? 'right-[45%] top-[6%] h-9 w-12 -rotate-12 opacity-70'
            : 'right-[8%] bottom-[10%] h-12 w-16 -rotate-12 opacity-35'
        }`}
        style={{ animationDelay: '0.9s' }}
      />
    </div>
  )
}
