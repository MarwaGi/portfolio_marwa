import { motion } from 'framer-motion'
import { Mail, Heart } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import { personalInfo } from '../data/portfolio'

const Li = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
)
const Gh = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)

export default function Footer() {
  const { lang, t } = useLang()
  const f = t.footer
  const nav = t.nav
  const sectionIds = ['home','about','experience','projects','skills','contact']
  const labels = [nav.home, nav.about, nav.experience, nav.projects, nav.skills, nav.contact]

  return (
    <footer className="bg-[#183B2E] text-[#F5F1EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <p className="font-serif text-2xl font-bold mb-3">M. Mefteh</p>
            <p className="text-[#AAB6A5] text-sm leading-relaxed">{f.tagline}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#AAB6A5] mb-5">{f.navigation}</p>
            <ul className="space-y-2">
              {sectionIds.map((id, i) => (
                <li key={id}>
                  <button onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-sm text-[#F5F1EB]/65 hover:text-[#F5F1EB] transition-colors">
                    {labels[i]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#AAB6A5] mb-5">{f.contact}</p>
            <div className="space-y-2 mb-6">
              <a href={`mailto:${personalInfo.email}`} className="block text-sm text-[#F5F1EB]/65 hover:text-[#F5F1EB] transition-colors">{personalInfo.email}</a>
              <p className="text-sm text-[#F5F1EB]/65">{personalInfo.phone}</p>
              <p className="text-sm text-[#F5F1EB]/65">{personalInfo.location}</p>
            </div>
            <div className="flex gap-2">
              {[
                { href: personalInfo.linkedin, icon: <Li />, label: 'LinkedIn' },
                { href: personalInfo.github,   icon: <Gh />, label: 'GitHub' },
                { href: `mailto:${personalInfo.email}`, icon: <Mail size={13} />, label: 'Email' },
              ].map(s => (
                <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer" aria-label={s.label}
                  className="w-8 h-8 rounded-full border border-[#F5F1EB]/20 flex items-center justify-center hover:bg-[#F5F1EB]/10 transition-colors">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-7 border-t border-[#F5F1EB]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#AAB6A5]">© {new Date().getFullYear()} Marwa Mefteh. {f.rights}</p>
         
        </div>
      </div>
    </footer>
  )
}
