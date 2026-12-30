export default function Cake3DSvg({ variant = 'rose-wreath', className = 'w-64 h-64' }) {
  return (
    <svg
      viewBox="0 0 320 320"
      className={`${className} drop-shadow-[0_22px_28px_rgba(20,8,5,0.55)]`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Gold Pedestal & Rim Gradients */}
        <linearGradient id="goldStand" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8F6322" />
          <stop offset="30%" stopColor="#F5D99B" />
          <stop offset="55%" stopColor="#D4A359" />
          <stop offset="80%" stopColor="#F7E3B5" />
          <stop offset="100%" stopColor="#7C5318" />
        </linearGradient>
        <radialGradient id="pedestalTop" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FCE7BA" />
          <stop offset="65%" stopColor="#D4A359" />
          <stop offset="100%" stopColor="#8A5E1E" />
        </radialGradient>

        {/* Cream & Frosting 3D Cylinder Gradients */}
        <linearGradient id="whiteCream3D" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E6DDD3" />
          <stop offset="28%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#FAF4EC" />
          <stop offset="100%" stopColor="#D9CEC3" />
        </linearGradient>
        <linearGradient id="pinkOmbre3D" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D9728A" />
          <stop offset="30%" stopColor="#F9B8C6" />
          <stop offset="65%" stopColor="#F49CAE" />
          <stop offset="100%" stopColor="#C45C75" />
        </linearGradient>
        <linearGradient id="skyCream3D" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9BC5DE" />
          <stop offset="32%" stopColor="#DDF0FA" />
          <stop offset="70%" stopColor="#BFE0F5" />
          <stop offset="100%" stopColor="#83B1CE" />
        </linearGradient>
        <linearGradient id="galaxy3D" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1D4E73" />
          <stop offset="45%" stopColor="#2C7AA1" />
          <stop offset="100%" stopColor="#112E47" />
        </linearGradient>
        <radialGradient id="rose3D" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FF5C72" />
          <stop offset="55%" stopColor="#C91832" />
          <stop offset="100%" stopColor="#6E0818" />
        </radialGradient>
        <radialGradient id="goldSphere" cx="30%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFF7DF" />
          <stop offset="50%" stopColor="#D4A359" />
          <stop offset="100%" stopColor="#7A5218" />
        </radialGradient>
      </defs>

      {/* Gold Cake Pedestal Base */}
      <ellipse cx="160" cy="274" rx="54" ry="12" fill="url(#goldStand)" />
      <path d="M144 246 L176 246 L184 274 L136 274 Z" fill="url(#goldStand)" />
      <ellipse cx="160" cy="242" rx="112" ry="20" fill="url(#goldStand)" />
      <ellipse cx="160" cy="238" rx="112" ry="18" fill="url(#pedestalTop)" />

      {/* 1. RED ROSE WREATH RUFFLED CAKE */}
      {variant === 'rose-wreath' && (
        <g>
          {/* Main Pleated Cylinder */}
          <path
            d="M68 158 L68 232 A92 16 0 0 0 252 232 L252 158 Z"
            fill="url(#whiteCream3D)"
          />
          {/* Vertical Ruffle Pleats */}
          {[82, 98, 114, 130, 146, 162, 178, 194, 210, 226, 240].map((x) => (
            <path
              key={x}
              d={`M${x} 162 Q${x + 4} 198 ${x} 236`}
              stroke="rgba(180,165,152,0.45)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
          <ellipse cx="160" cy="158" rx="92" ry="18" fill="#FFFFFF" />

          {/* Red Satin Ribbon Bows */}
          <path d="M156 176 L146 218 M164 176 L174 214" stroke="#D11932" strokeWidth="4" strokeLinecap="round" />
          <path d="M95 170 L87 204" stroke="#D11932" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M225 170 L233 204" stroke="#D11932" strokeWidth="3.2" strokeLinecap="round" />

          {/* Fresh Red Roses Wreath */}
          {[
            [95, 152, 16],
            [122, 144, 17],
            [154, 140, 18],
            [188, 142, 18],
            [218, 150, 16],
            [115, 162, 17],
            [150, 165, 19],
            [186, 164, 18],
            [212, 159, 15],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill="url(#rose3D)" />
              <path
                d={`M${cx - r * 0.45} ${cy} Q${cx} ${cy - r * 0.55} ${cx + r * 0.45} ${cy}`}
                stroke="#FF8FA0"
                strokeWidth="1.8"
                opacity="0.7"
              />
              <circle cx={cx - r * 0.6} cy={cy + r * 0.5} r="2.2" fill="#FFFFFF" opacity="0.9" />
              <circle cx={cx + r * 0.65} cy={cy + r * 0.4} r="2" fill="#FFFFFF" opacity="0.85" />
            </g>
          ))}
        </g>
      )}

      {/* 2. 2-TIER PINK FAIRY & BUTTERFLY CAKE */}
      {variant === 'pink-butterfly' && (
        <g>
          {/* Bottom Tier */}
          <path d="M74 176 L74 234 A86 15 0 0 0 246 234 L246 176 Z" fill="url(#pinkOmbre3D)" />
          <ellipse cx="160" cy="176" rx="86" ry="15" fill="#FFD1DC" />
          {/* Top Tier */}
          <path d="M104 112 L104 174 A56 11 0 0 0 216 174 L216 112 Z" fill="url(#pinkOmbre3D)" />
          <ellipse cx="160" cy="112" rx="56" ry="11" fill="#FFE3EA" />

          {/* Gold Spheres */}
          {[
            [92, 174, 8],
            [114, 178, 6],
            [210, 178, 8],
            [228, 172, 6],
            [128, 114, 7],
            [192, 114, 7],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="url(#goldSphere)" />
          ))}

          {/* 3D Pink Butterflies */}
          <g transform="translate(88 128) rotate(-14)">
            <ellipse cx="-6" cy="-4" rx="9" ry="6" fill="#FF9EB5" opacity="0.9" />
            <ellipse cx="6" cy="-4" rx="9" ry="6" fill="#FFC2D1" opacity="0.9" />
          </g>
          <g transform="translate(226 144) rotate(18)">
            <ellipse cx="-6" cy="-4" rx="9" ry="6" fill="#FF9EB5" opacity="0.9" />
            <ellipse cx="6" cy="-4" rx="9" ry="6" fill="#FFC2D1" opacity="0.9" />
          </g>

          {/* Gold Acrylic Topper */}
          <rect x="158" y="68" width="3" height="44" fill="url(#goldStand)" />
          <rect x="116" y="48" width="88" height="28" rx="14" fill="#3B1D16" stroke="#D4A359" strokeWidth="2" />
          <text x="160" y="66" textAnchor="middle" fill="#F5D99B" fontSize="11" fontWeight="bold">
            Happy Birthday
          </text>
        </g>
      )}

      {/* 3. PRINCESS & UNICORN RAINBOW CAKE */}
      {variant === 'princess-unicorn' && (
        <g>
          {/* Sky Blue Cake Body */}
          <path d="M78 144 L78 232 A82 15 0 0 0 242 232 L242 144 Z" fill="url(#skyCream3D)" />
          <ellipse cx="160" cy="144" rx="82" ry="15" fill="#EBF7FD" />

          {/* Rainbow Arch Topper */}
          <path d="M114 140 A46 46 0 0 1 206 140" stroke="#F49CAE" strokeWidth="8" strokeLinecap="round" />
          <path d="M122 140 A38 38 0 0 1 198 140" stroke="#F7D488" strokeWidth="7" strokeLinecap="round" />
          <path d="M130 140 A30 30 0 0 1 190 140" stroke="#A6D8F5" strokeWidth="6" strokeLinecap="round" />

          {/* Soft White Clouds */}
          <circle cx="114" cy="142" r="10" fill="#FFFFFF" />
          <circle cx="126" cy="144" r="8" fill="#FFFFFF" />
          <circle cx="206" cy="142" r="10" fill="#FFFFFF" />
          <circle cx="194" cy="144" r="8" fill="#FFFFFF" />

          {/* 3D Blue Butterflies & Pearls */}
          <g transform="translate(96 176) rotate(-18)">
            <ellipse cx="-6" cy="-4" rx="8" ry="5" fill="#4BA3D9" />
            <ellipse cx="6" cy="-4" rx="8" ry="5" fill="#7AC2ED" />
          </g>
          <g transform="translate(220 168) rotate(16)">
            <ellipse cx="-6" cy="-4" rx="8" ry="5" fill="#4BA3D9" />
            <ellipse cx="6" cy="-4" rx="8" ry="5" fill="#7AC2ED" />
          </g>
          {[
            [135, 195],
            [160, 188],
            [185, 202],
            [148, 214],
            [174, 174],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.5" fill="#FFFFFF" opacity="0.9" />
          ))}
        </g>
      )}

      {/* 4. SPACE & ASTRONAUT GALAXY CAKE */}
      {variant === 'space-astronaut' && (
        <g>
          <path d="M78 144 L78 232 A82 15 0 0 0 242 232 L242 144 Z" fill="url(#galaxy3D)" />
          <ellipse cx="160" cy="144" rx="82" ry="15" fill="#2A6E94" />

          {/* Ringed Planet Topper */}
          <circle cx="196" cy="112" r="16" fill="#F4A261" />
          <ellipse
            cx="196"
            cy="112"
            rx="28"
            ry="6"
            transform="rotate(-18 196 112)"
            stroke="#FFE5B4"
            strokeWidth="3"
          />

          {/* Cute Rocket Topper */}
          <path d="M126 92 C136 106 136 124 126 134 C116 124 116 106 126 92 Z" fill="#FFFFFF" />
          <path d="M126 92 C130 98 131 102 131 104 L121 104 C121 102 122 98 126 92 Z" fill="#E63946" />
          <circle cx="126" cy="113" r="4" fill="#457B9D" />

          {/* Stars & White Chocolate Spheres */}
          {[
            [102, 172],
            [132, 198],
            [162, 178],
            [195, 190],
            [222, 168],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.2" fill="#FFF7DF" />
          ))}
          <circle cx="152" cy="146" r="8" fill="#FFFFFF" />
          <circle cx="166" cy="148" r="6" fill="#E2ECE9" />
          <circle cx="138" cy="148" r="5" fill="#FFFFFF" />
        </g>
      )}

      {/* 5. WHITE RIBBON DRESS GOWN CAKE */}
      {variant === 'white-gown' && (
        <g>
          {/* Sculpted Flared Gown */}
          <path
            d="M112 124 C104 176 74 202 68 232 A92 16 0 0 0 252 232 C246 202 216 176 208 124 Z"
            fill="url(#whiteCream3D)"
          />
          <ellipse cx="160" cy="124" rx="48" ry="11" fill="#FFFFFF" />

          {/* Red Satin Waist Sash & Bow */}
          <path d="M108 134 Q160 144 212 134" stroke="#C91832" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="148" cy="138" rx="12" ry="7" transform="rotate(-15 148 138)" fill="#E6223E" />
          <ellipse cx="172" cy="138" rx="12" ry="7" transform="rotate(15 172 138)" fill="#E6223E" />
          <circle cx="160" cy="138" r="5.5" fill="#9E0B20" />

          {/* Rose Crown */}
          {[
            [132, 120, 12],
            [160, 118, 14],
            [188, 120, 12],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="url(#rose3D)" />
          ))}
        </g>
      )}
    </svg>
  )
}
