import { motion } from 'framer-motion'
import { Award, BadgeCheck } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import { certifications } from '../data/portfolio'

export default function Certifications() {
  const { t } = useLang()
  const c = t.certifications
  return (
    <section id="certifications" className="section-padding bg-[#242824]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-px bg-[#AAB6A5]" />
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#AAB6A5]">{c.label}</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F1EB] leading-tight">{c.title}</h2>
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#AAB6A5]/65 max-w-xs text-sm leading-relaxed md:text-right">
            {c.subtitle}
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications.map((cert, i) => (
            <motion.div key={cert.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, borderColor: '#AAB6A580' }}
              className="relative group rounded-2xl p-6 border border-[#F5F1EB]/8 overflow-hidden transition-all duration-300"
              style={{ backgroundColor: '#F5F1EB06' }}
            >
              {/* bg accent */}
              <div className="absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-[0.04] group-hover:opacity-[0.08] transition-opacity"
                style={{ backgroundColor: i % 2 === 0 ? '#AAB6A5' : '#D9D0C5' }} />

              <div className="flex items-center justify-between mb-5">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider"
                  style={{ color: '#AAB6A5', backgroundColor: '#AAB6A515', border: '1px solid #AAB6A525' }}>
                  {cert.issuer}
                </span>
                <BadgeCheck size={15} className="text-[#AAB6A5]/40 group-hover:text-[#AAB6A5] transition-colors" />
              </div>

              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.5 }}
                className="w-11 h-11 rounded-xl bg-[#F5F1EB]/8 flex items-center justify-center mb-4">
                <Award size={21} className="text-[#AAB6A5]" />
              </motion.div>

              <h3 className="font-serif text-sm font-bold text-[#F5F1EB]/90 leading-snug">{cert.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
