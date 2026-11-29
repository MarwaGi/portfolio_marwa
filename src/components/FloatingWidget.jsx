import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SECTIONS = {
  home:           { line1: 'const marwa',      line2: '= new Engineer()',    label: 'Home',        color: '#183B2E' },
  about:          { line1: 'passion.forEach',  line2: '(skill => master())', label: 'About',       color: '#345747' },
  experience:     { line1: 'internships: 3',   line2: '// SAP · PHP · ML',   label: 'Experience',  color: '#183B2E' },
  projects:       { line1: 'projects.map',     line2: '(p => build(p))',      label: 'Projects',    color: '#345747' },
  skills:         { line1: 'skills.length',    line2: '// 20+ technologies',  label: 'Skills',      color: '#183B2E' },
  education:      { line1: 'degree: "IIT"',    line2: '// Sfax 2024–2027',    label: 'Education',   color: '#345747' },
  certifications: { line1: 'certified: true',  line2: '// IBM + SAP',         label: 'Credentials', color: '#183B2E' },
  contact:        { line1: "marwa.contact()",  line2: "// Let's connect!",    label: 'Contact',     color: '#345747' },
}

export default function FloatingWidget() {
  const [section, setSection] = useState('home')
  const [visible, setVisible] = useState(false)
  const [cursor, setCursor] = useState(true)
  const [activeRow, setActiveRow] = useState(0)

  const sc = SECTIONS[section] || SECTIONS.home

  useEffect(() => {
    const ids = Object.keys(SECTIONS)
    const obs = ids.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setSection(id) },
        { threshold: 0.3 }
      )
      o.observe(el)
      return o
    })
    return () => obs.forEach(o => o?.disconnect())
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1000)
    const c = setInterval(() => setCursor(v => !v), 520)
    const r = setInterval(() => setActiveRow(v => (v + 1) % 4), 700)
    return () => { clearTimeout(t); clearInterval(c); clearInterval(r) }
  }, [])

  const rows = [
    { w: 56, col: sc.color },
    { w: 76, col: '#AAB6A5' },
    { w: 40, col: sc.color },
    { w: 64, col: '#AAB6A5' },
  ]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4 }}
          transition={{ type: 'spring', stiffness: 160, damping: 16 }}
          className="fixed bottom-6 right-6 z-40 hidden lg:flex flex-col items-center gap-3"
          style={{ pointerEvents: 'none' }}
        >
          {/* Speech bubble */}
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div
                className="px-4 py-2 rounded-2xl text-xs font-bold tracking-wide"
                style={{
                  backgroundColor: sc.color,
                  color: '#F5F1EB',
                  boxShadow: `0 6px 20px ${sc.color}50`,
                  letterSpacing: '0.03em',
                }}
              >
                {sc.label}
              </div>
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45"
                style={{ backgroundColor: sc.color }} />
            </motion.div>
          </AnimatePresence>

          {/* ── BIG PC MASCOT ── */}
          <div className="relative" style={{ width: 160, height: 160 }}>

            {/* Rotating orbit ring */}
            <motion.svg viewBox="0 0 160 160" className="absolute inset-0 w-full h-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
              <circle cx="80" cy="80" r="75" fill="none"
                stroke={sc.color} strokeWidth="1.2"
                strokeDasharray="3 5" opacity="0.3" />
              <motion.circle cx="80" cy="5" r="5" fill={sc.color} opacity="0.7"
                animate={{ opacity: [0.4, 1, 0.4], r: [4, 6, 4] }}
                transition={{ duration: 2, repeat: Infinity }} />
            </motion.svg>

            {/* Counter-rotating text */}
            <motion.svg viewBox="0 0 160 160" className="absolute inset-0 w-full h-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
              <defs>
                <path id="fring" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
              </defs>
              <text fontSize="6.5" fontFamily="Inter,sans-serif" fontWeight="700"
                letterSpacing="2.8" fill={sc.color} opacity="0.55">
                <textPath href="#fring">SOFTWARE · DATA · CLOUD · AI ·</textPath>
              </text>
            </motion.svg>

            {/* PC body — bobs and tilts like Kmar's robot */}
            <motion.div
              className="absolute"
              style={{ inset: 20 }}
              animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg viewBox="0 0 120 100" fill="none" className="w-full h-full">
                {/* Shadow */}
                <motion.ellipse cx="60" cy="99" rx="46" ry="4"
                  fill="#183B2E" opacity="0.12"
                  animate={{ scaleX: [1, 0.85, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} />

                {/* Keyboard base */}
                <rect x="4" y="80" width="112" height="16" rx="5" fill="#183B2E" />
                <rect x="4" y="80" width="112" height="16" rx="5" stroke="#345747" strokeWidth="0.9" />
                {[0,1,2,3,4,5,6,7].map(i => (
                  <rect key={i} x={10 + i * 13} y={84} width="10" height="6" rx="2"
                    fill="#345747" opacity="0.45" />
                ))}
                <rect x="38" y="84" width="44" height="8" rx="3" fill="#345747" opacity="0.6" />

                {/* Screen housing */}
                <rect x="10" y="4" width="100" height="76" rx="7" fill="#183B2E" />
                <rect x="10" y="4" width="100" height="76" rx="7" stroke="#345747" strokeWidth="1" />

                {/* Screen glass */}
                <rect x="15" y="9" width="90" height="66" rx="4" fill="#0c1d14" />

                {/* Glow */}
                <defs>
                  <radialGradient id="fglow" cx="50%" cy="38%" r="62%">
                    <stop offset="0%" stopColor={sc.color} stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#0c1d14" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect x="15" y="9" width="90" height="66" rx="4" fill="url(#fglow)" />

                {/* Prompt */}
                <text x="20" y="24" fontSize="8.5" fontFamily="monospace"
                  fill="#AAB6A5" opacity="0.6">›</text>

                {/* Code — changes per section */}
                <AnimatePresence mode="wait">
                  <motion.g key={section}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <text x="30" y="24" fontSize="8" fontFamily="monospace"
                      fill={sc.color} fontWeight="bold" opacity="0.95">{sc.line1}</text>
                    <text x="30" y="36" fontSize="8" fontFamily="monospace"
                      fill="#AAB6A5" opacity="0.8">{sc.line2}</text>
                  </motion.g>
                </AnimatePresence>

                {/* Animated code rows */}
                {rows.map((r, i) => (
                  <g key={i}>
                    <rect x="20" y={46 + i * 7} width={r.w} height="3" rx="1.5"
                      fill={r.col} opacity="0.1" />
                    <motion.rect x="20" y={46 + i * 7} height="3" rx="1.5" fill={r.col}
                      animate={{
                        width: activeRow === i ? r.w : r.w * 0.3,
                        opacity: activeRow === i ? 0.85 : 0.22,
                      }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }} />
                  </g>
                ))}

                {/* Blinking cursor */}
                <rect x="20" y="74" width="2.5" height="6" rx="0.8"
                  fill="#F5F1EB" opacity={cursor ? 0.9 : 0} />

                {/* Camera dot */}
                <motion.circle cx="60" cy="6" r="2"
                  fill="#345747" opacity="0.6"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2.5, repeat: Infinity }} />

                {/* Glare */}
                <rect x="15" y="9" width="12" height="66" rx="2" fill="white" opacity="0.015" />
              </svg>
            </motion.div>

            {/* Section colour dot */}
            <AnimatePresence mode="wait">
              <motion.div
                key={sc.color}
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-[#F5F1EB]"
                style={{ backgroundColor: sc.color }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
