import { motion } from 'framer-motion'
import { Download, Mail, ChevronDown, MapPin } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import { personalInfo } from '../data/portfolio'

const Li = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
)
const Gh = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)

const up = (d = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay: d, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section id="home" className="relative min-h-screen bg-[#F5F1EB] flex flex-col overflow-hidden">

      {/* Background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, #183B2E08 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <svg className="absolute top-16 left-6 opacity-[0.07]" width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="76" stroke="#183B2E" strokeWidth="1.5" strokeDasharray="6 5" fill="none"/>
          <circle cx="80" cy="80" r="52" stroke="#183B2E" strokeWidth="1" strokeDasharray="4 6" fill="none"/>
          <circle cx="80" cy="80" r="28" stroke="#183B2E" strokeWidth="0.7" strokeDasharray="3 7" fill="none"/>
        </svg>
        <svg className="absolute bottom-32 left-20 opacity-[0.05]" width="100" height="100" viewBox="0 0 100 100">
          <rect x="3" y="3" width="94" height="94" rx="16" stroke="#345747" strokeWidth="1.5" strokeDasharray="5 5" fill="none"/>
        </svg>
        <motion.div className="absolute top-1/3 right-20 w-3 h-3 rounded-full bg-[#183B2E]"
          animate={{ opacity: [0.1, 0.3, 0.1], y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity }}/>
        <motion.div className="absolute top-1/2 right-36 w-2 h-2 rounded-full bg-[#345747]"
          animate={{ opacity: [0.15, 0.4, 0.15], y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}/>
        <motion.div className="absolute bottom-1/3 right-28 w-4 h-4 rounded-full bg-[#AAB6A5]"
          animate={{ opacity: [0.1, 0.25, 0.1], y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}/>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full flex-1 flex flex-col justify-center pt-20 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* LEFT */}
          <div className="order-2 lg:order-1">
            <motion.div {...up(0.1)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#183B2E]/20 bg-[#183B2E]/6 mb-8 cursor-default">
              <motion.span className="w-2 h-2 rounded-full bg-[#183B2E]"
                animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}/>
              <span className="text-xs font-semibold text-[#183B2E] tracking-wide">{h.availability}</span>
            </motion.div>

            <motion.p {...up(0.18)} className="text-sm font-bold text-[#345747] tracking-[0.2em] uppercase mb-3">
              {h.greeting}
            </motion.p>

            <motion.h1 {...up(0.26)}
              className="font-serif font-bold text-[#183B2E] leading-[1.03] mb-4"
              style={{ fontSize: 'clamp(3rem, 6vw, 4.8rem)' }}>
              Marwa<br />Mefteh
            </motion.h1>

            <motion.div {...up(0.33)} className="flex items-center gap-3 mb-5">
              <div className="w-12 h-px bg-[#183B2E]"/>
              <p className="font-serif text-lg text-[#345747] italic">{h.title}</p>
            </motion.div>

            <motion.p {...up(0.38)}
              className="text-[11px] font-bold tracking-[0.24em] uppercase mb-6"
              style={{ color: '#AAB6A5' }}>
              {h.tagline}
            </motion.p>

            <motion.p {...up(0.44)}
              className="text-[#242824]/65 leading-relaxed max-w-lg mb-6"
              style={{ fontSize: '0.925rem' }}>
              {h.bio}
            </motion.p>

            <motion.div {...up(0.48)} className="flex items-center gap-1.5 text-sm text-[#242824]/45 mb-10">
              <MapPin size={13} className="text-[#345747]"/>
              <span>{personalInfo.location}</span>
            </motion.div>

            {/* CTA */}
            <motion.div {...up(0.52)} className="flex flex-wrap gap-3 mb-8">
              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: '#345747' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-2.5 bg-[#183B2E] text-[#F5F1EB] text-sm font-semibold rounded-full transition-colors">
                {h.viewProjects}
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                href={personalInfo.cv} download="Marwa_Mefteh_CV.pdf"
                className="flex items-center gap-2 px-6 py-2.5 border-2 border-[#183B2E] text-[#183B2E] text-sm font-semibold rounded-full hover:bg-[#183B2E] hover:text-[#F5F1EB] transition-all">
                <Download size={13}/>{h.downloadCV}
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.03, borderColor: '#183B2E', color: '#183B2E' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-2.5 border border-[#D9D0C5] text-[#242824]/65 text-sm font-medium rounded-full transition-all">
                {h.contactMe}
              </motion.button>
            </motion.div>

            {/* Social */}
            <motion.div {...up(0.56)} className="flex items-center gap-3">
              {[
                { href: personalInfo.linkedin, icon: <Li/>, label: 'LinkedIn' },
                { href: personalInfo.github,   icon: <Gh/>, label: 'GitHub' },
                { href: `mailto:${personalInfo.email}`, icon: <Mail size={15}/>, label: 'Email' },
              ].map(s => (
                <motion.a key={s.label} href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer" aria-label={s.label}
                  whileHover={{ scale: 1.15, borderColor: '#183B2E', color: '#183B2E', backgroundColor: '#183B2E0D' }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full border border-[#D9D0C5] flex items-center justify-center text-[#242824]/55 transition-all">
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Portrait */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Animated rings */}
              {[16, 30].map((inset, i) => (
                <motion.div key={i}
                  className="absolute rounded-[2.5rem] border border-[#183B2E]"
                  style={{ inset: -inset, opacity: 0.07 + i * 0.03 }}
                  animate={{ scale: [1, 1.015 + i * 0.005, 1] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
                />
              ))}

              {/* Accent shapes */}
              <motion.div className="absolute -bottom-5 -right-5 w-28 h-28 rounded-3xl -z-10 bg-[#183B2E]"
                animate={{ opacity: [0.07, 0.13, 0.07] }}
                transition={{ duration: 3.5, repeat: Infinity }}/>
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-2xl -z-10 bg-[#AAB6A5]/20"/>

              {/* Portrait */}
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#F5F1EB]"
                style={{
                  width: 'clamp(260px, 30vw, 365px)',
                  height: 'clamp(315px, 36vw, 440px)',
                  boxShadow: '0 32px 80px #183B2E22, 0 8px 24px #183B2E12',
                }}>
                <img src="/marwa-portfolio/images/marwa.png" alt="Marwa Mefteh"
                  className="w-full h-full object-cover object-top" loading="eager"/>
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, #183B2E18 0%, transparent 55%)' }}/>
              </div>

              {/* Floating info cards */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                whileHover={{ y: -3 }}
                className="absolute -bottom-5 -left-6 bg-white rounded-2xl px-4 py-3 border border-[#D9D0C5] cursor-default"
                style={{ boxShadow: '0 8px 24px #183B2E12' }}>
                <p className="text-[10px] text-[#242824]/45 mb-0.5">{h.studyingAt}</p>
                <p className="text-xs font-bold text-[#183B2E]">IIT Sfax, Tunisia</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 }}
                whileHover={{ y: -3 }}
                className="absolute -top-4 -right-4 bg-[#183B2E] rounded-2xl px-3 py-2 cursor-default"
                style={{ boxShadow: '0 8px 20px #183B2E30' }}>
                <p className="text-[10px] font-bold text-[#AAB6A5] tracking-wider">SOFTWARE</p>
                <p className="text-[10px] font-bold text-[#F5F1EB]/70 tracking-wider">ENGINEERING</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        className="relative z-10 flex justify-center pb-8">
        <motion.button
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-col items-center gap-1 text-[#242824]/30 hover:text-[#183B2E] transition-colors">
          <span className="text-[9px] tracking-[0.25em] uppercase font-bold">Scroll</span>
          <ChevronDown size={15}/>
        </motion.button>
      </motion.div>
    </section>
  )
}
