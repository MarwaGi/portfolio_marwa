import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, GraduationCap, Sparkles } from 'lucide-react'
import SectionLabel from '../components/SectionLabel'
import { useLang } from '../i18n/LangContext'
import { personalInfo } from '../data/portfolio'

export default function About() {
  const { t } = useLang()
  const a = t.about
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const stats = [
    { v: '3+', l: a.internships },
    { v: '6+', l: a.projects },
    { v: '4',  l: a.certifications },
  ]

  return (
    <section id="about" className="section-padding bg-[#F5F1EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left card ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* shadow offset */}
            <div className="absolute inset-0 bg-[#183B2E] rounded-3xl translate-x-3 translate-y-3 opacity-[0.07]" />

            <div className="relative bg-[#183B2E] rounded-3xl p-8 text-[#F5F1EB] overflow-hidden">
              <div className="absolute -top-14 -right-14 w-44 h-44 rounded-full bg-[#345747] opacity-25" />
              <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#AAB6A5] opacity-10" />

              <div className="relative z-10">
                <div className="mb-7">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#AAB6A5] mb-2">Software Engineer</p>
                  <h3 className="font-serif text-3xl font-semibold">Marwa Mefteh</h3>
                </div>

                <div className="space-y-4 mb-8">
                  {[
                    { icon: GraduationCap, title: 'IIT Sfax', sub: 'Engineering Degree, 2024–2027' },
                    { icon: GraduationCap, title: 'ISIMS', sub: "Bachelor's in Big Data, 2021–2024" },
                    { icon: MapPin, title: personalInfo.location, sub: a.availableFor },
                  ].map((item, i) => (
                    <motion.div key={i}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                      className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#F5F1EB]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <item.icon size={15} className="text-[#AAB6A5]" />
                      </div>
                      <div>
                        <p className="text-[#F5F1EB]/90 text-sm font-semibold">{item.title}</p>
                        <p className="text-[#AAB6A5] text-xs">{item.sub}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-6 border-t border-[#F5F1EB]/10 grid grid-cols-3 gap-4 text-center">
                  {stats.map((s, i) => (
                    <motion.div key={i}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.35 + i * 0.08 }}>
                      <p className="font-serif text-2xl font-bold text-[#F5F1EB]">{s.v}</p>
                      <p className="text-[#AAB6A5] text-[10px] mt-0.5">{s.l}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Right text ── */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}>
              <SectionLabel>{a.label}</SectionLabel>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#183B2E] leading-tight mb-6">
                {a.title}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-4 text-[#242824]/68 leading-relaxed mb-8 text-[0.925rem]">
              <p dangerouslySetInnerHTML={{ __html: a.p1.replace(/<b>/g, '<strong class="text-[#183B2E] font-semibold">').replace(/<\/b>/g,'</strong>') }} />
              <p dangerouslySetInnerHTML={{ __html: a.p2.replace(/<b>/g, '<strong class="text-[#183B2E] font-semibold">').replace(/<\/b>/g,'</strong>') }} />
              <p dangerouslySetInnerHTML={{ __html: a.p3.replace(/<b>/g, '<strong class="text-[#183B2E] font-semibold">').replace(/<\/b>/g,'</strong>') }} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={13} className="text-[#183B2E]" />
                <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#183B2E]">{a.interestsLabel}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {personalInfo.interests.map((interest, i) => (
                  <motion.span key={interest}
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.28 + i * 0.05 }}
                    whileHover={{ scale: 1.05, backgroundColor: '#183B2E', color: '#F5F1EB' }}
                    className="px-4 py-1.5 rounded-full text-sm font-medium border border-[#183B2E]/20 text-[#183B2E] bg-[#183B2E]/5 transition-all cursor-default">
                    {interest}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
