import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

/* Floating cards that orbit the PC — like Kmar's robot holding cards */
const CARDS = [
  { label: 'Software Eng.',  sub: 'Spring Boot · Java',    angle: -45,  r: 155, delay: 0    },
  { label: 'Data & BI',      sub: 'SSIS · Power BI',       angle: 30,   r: 160, delay: 0.15 },
  { label: 'SAP S/4HANA',    sub: 'CDS · Fiori · OData',   angle: 110,  r: 150, delay: 0.3  },
  { label: 'Machine Learning',sub: 'Python · Scikit-learn', angle: 200,  r: 158, delay: 0.45 },
  { label: 'Cloud & DevOps', sub: 'Docker · OVHcloud',     angle: 270,  r: 148, delay: 0.6  },
]

function FloatingCard({ label, sub, angle, r, delay, accent }) {
  const rad = (angle * Math.PI) / 180
  const x = Math.cos(rad) * r
  const y = Math.sin(rad) * r

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, x, y }}
      animate={{ opacity: 1, scale: 1, x, y }}
      transition={{ duration: 0.7, delay, type: 'spring', stiffness: 120, damping: 14 }}
      style={{ position: 'absolute', top: '50%', left: '50%', translateX: '-50%', translateY: '-50%' }}
      whileHover={{ scale: 1.08, zIndex: 20 }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.8 + delay, repeat: Infinity, ease: 'easeInOut', delay: delay * 2 }}
        className="rounded-2xl px-4 py-3 border shadow-lg cursor-default select-none"
        style={{
          backgroundColor: '#F5F1EB',
          borderColor: accent + '30',
          boxShadow: `0 8px 28px ${accent}18`,
          minWidth: 130,
          transform: `translate(${x}px, ${y}px)`,
        }}
      >
        <p className="text-xs font-bold text-[#183B2E] leading-tight">{label}</p>
        <p className="text-[10px] text-[#AAB6A5] mt-0.5 leading-tight">{sub}</p>
      </motion.div>
    </motion.div>
  )
}

/* The PC / Laptop SVG */
function PCBody({ accent }) {
  const [cursor, setCursor] = useState(true)
  const [row, setRow] = useState(0)
  const rows = [
    { w: 90, col: accent },
    { w: 130, col: '#AAB6A5' },
    { w: 70, col: accent },
    { w: 110, col: '#AAB6A5' },
    { w: 80, col: accent },
  ]

  useEffect(() => {
    const c = setInterval(() => setCursor(v => !v), 500)
    const r = setInterval(() => setRow(v => (v + 1) % rows.length), 700)
    return () => { clearInterval(c); clearInterval(r) }
  }, [])

  return (
    <svg viewBox="0 0 220 170" fill="none" style={{ width: 220, height: 170 }}>
      {/* Drop shadow */}
      <ellipse cx="110" cy="168" rx="80" ry="6" fill="#183B2E" opacity="0.12" />

      {/* Keyboard base */}
      <rect x="6" y="138" width="208" height="26" rx="8" fill="#183B2E" />
      <rect x="6" y="138" width="208" height="26" rx="8" stroke="#345747" strokeWidth="1.2" />
      {/* Key rows */}
      {[0,1,2,3,4,5,6,7,8].map(i => (
        <rect key={i} x={14 + i * 21} y={143} width="16" height="9" rx="3"
          fill="#345747" opacity="0.5" />
      ))}
      {/* Trackpad */}
      <rect x="74" y="145" width="72" height="12" rx="4" fill="#345747" opacity="0.65" />

      {/* Screen housing */}
      <rect x="18" y="4" width="184" height="134" rx="10" fill="#183B2E" />
      <rect x="18" y="4" width="184" height="134" rx="10" stroke="#345747" strokeWidth="1.2" />

      {/* Screen glass */}
      <rect x="24" y="10" width="172" height="122" rx="6" fill="#0c1d14" />

      {/* Screen glow */}
      <defs>
        <radialGradient id="pcglow" cx="50%" cy="38%" r="62%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
          <stop offset="100%" stopColor="#0c1d14" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="24" y="10" width="172" height="122" rx="6" fill="url(#pcglow)" />

      {/* Code lines on screen */}
      <text x="32" y="30" fontSize="10" fontFamily="monospace" fill="#AAB6A5" opacity="0.6">›_</text>
      <text x="48" y="30" fontSize="10" fontFamily="monospace" fill={accent} fontWeight="bold" opacity="0.9">
        const marwa
      </text>
      <text x="48" y="44" fontSize="10" fontFamily="monospace" fill="#AAB6A5" opacity="0.75">
        = new Engineer()
      </text>

      {/* Animated code rows */}
      {rows.map((r, i) => (
        <g key={i}>
          <rect x="32" y={58 + i * 11} width={r.w} height="4" rx="2"
            fill={r.col} opacity="0.1" />
          <motion.rect
            x="32" y={58 + i * 11} height="4" rx="2" fill={r.col}
            animate={{ width: row === i ? r.w : r.w * 0.3, opacity: row === i ? 0.85 : 0.22 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          />
        </g>
      ))}

      {/* Blinking cursor */}
      <rect x="32" y="118" width="3.5" height="9" rx="1"
        fill="#F5F1EB" opacity={cursor ? 0.9 : 0} />

      {/* Camera dot */}
      <circle cx="110" cy="7" r="2.5" fill="#345747" opacity="0.5" />

      {/* Screen glare */}
      <rect x="24" y="10" width="20" height="122" rx="3" fill="white" opacity="0.015" />
    </svg>
  )
}

export default function PCMascot({ accent = '#183B2E' }) {
  return (
    <div className="relative flex items-center justify-center"
      style={{ width: 480, height: 480 }}>

      {/* Outer orbit ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-dashed"
        style={{ borderColor: accent + '20' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />

      {/* Inner orbit ring */}
      <div
        className="absolute rounded-full border"
        style={{
          inset: 60,
          borderColor: accent + '12',
          borderStyle: 'dashed',
        }}
      />

      {/* Floating skill cards */}
      {CARDS.map((card, i) => (
        <FloatingCard key={i} {...card} accent={accent} />
      ))}

      {/* PC in center — floats up/down */}
      <motion.div
        className="relative z-10"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Glow behind PC */}
        <div
          className="absolute inset-0 rounded-full blur-3xl -z-10"
          style={{ backgroundColor: accent + '18', transform: 'scale(1.3)' }}
        />
        <PCBody accent={accent} />
      </motion.div>
    </div>
  )
}
