import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import { personalInfo } from '../data/portfolio'

const sectionIds = ['home', 'about', 'experience', 'projects', 'skills', 'contact']

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const nav = t.nav
  const labels = [nav.home, nav.about, nav.experience, nav.projects, nav.skills, nav.contact]

  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && window.scrollY >= el.offsetTop - 130) { setActive(sectionIds[i]); break }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = id => {
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#F5F1EB]/95 backdrop-blur-md shadow-sm border-b border-[#D9D0C5]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-4">

          {/* Logo */}
          <button onClick={() => scrollTo('home')}
            className="font-serif text-xl font-semibold text-[#183B2E] hover:text-[#345747] transition-colors tracking-tight flex-shrink-0">
            Marwa Mefteh
          </button>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
            {sectionIds.map((id, i) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-full ${
                      isActive ? 'text-[#183B2E]' : 'text-[#242824]/60 hover:text-[#183B2E]'
                    }`}
                  >
                    {isActive && (
                      <motion.span layoutId="pill"
                        className="absolute inset-0 bg-[#183B2E]/10 rounded-full"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }} />
                    )}
                    <span className="relative z-10">{labels[i]}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Right: lang switcher + CV */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            {/* EN / FR toggle */}
            <div className="flex items-center bg-[#183B2E]/8 rounded-full p-0.5 border border-[#183B2E]/15">
              {['en', 'fr'].map(l => (
                <button key={l} onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider transition-all duration-200 ${
                    lang === l
                      ? 'bg-[#183B2E] text-[#F5F1EB] shadow-sm'
                      : 'text-[#183B2E]/60 hover:text-[#183B2E]'
                  }`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <a href={personalInfo.cv} download="CV_Marwa_Mefteh.pdf"
              className="flex items-center gap-1.5 px-4 py-2 bg-[#183B2E] text-[#F5F1EB] text-xs font-semibold rounded-full hover:bg-[#345747] transition-colors">
              <Download size={12} />
              {nav.cv}
            </a>
          </div>

          {/* Mobile burger */}
          <button className="md:hidden p-2 text-[#183B2E] rounded-lg hover:bg-[#183B2E]/8 transition-colors"
            onClick={() => setMobileOpen(v => !v)} aria-label="Menu">
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#F5F1EB]/98 backdrop-blur-md border-b border-[#D9D0C5] shadow-lg md:hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {sectionIds.map((id, i) => (
                <button key={id} onClick={() => scrollTo(id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active === id ? 'bg-[#183B2E] text-[#F5F1EB]' : 'text-[#242824]/75 hover:bg-[#183B2E]/8 hover:text-[#183B2E]'
                  }`}>
                  {labels[i]}
                </button>
              ))}
              {/* Lang toggle mobile */}
              <div className="flex items-center gap-2 px-4 pt-2">
                {['en', 'fr'].map(l => (
                  <button key={l} onClick={() => setLang(l)}
                    className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all border ${
                      lang === l ? 'bg-[#183B2E] text-[#F5F1EB] border-[#183B2E]' : 'text-[#183B2E] border-[#D9D0C5] hover:border-[#183B2E]'
                    }`}>
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              <a href={personalInfo.cv} download="CV_Marwa_Mefteh.pdf"
                className="flex items-center justify-center gap-2 mx-4 mt-1 py-3 bg-[#183B2E] text-[#F5F1EB] text-sm font-semibold rounded-xl">
                <Download size={14} /> {nav.cv}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
