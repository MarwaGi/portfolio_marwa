import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar } from 'lucide-react'
import SectionLabel from '../components/SectionLabel'
import { useLang } from '../i18n/LangContext'
import { education } from '../data/portfolio'

export default function Education() {
  const { t } = useLang()
  const e = t.education
  return (
    <section id="education" className="section-padding bg-[#F5F1EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <SectionLabel>{e.label}</SectionLabel>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#183B2E] leading-tight mb-5">{e.title}</h2>
              <p className="text-[#242824]/55 leading-relaxed text-sm">{e.subtitle}</p>
            </motion.div>
          </div>

          <div className="relative pl-10 md:pl-14">
            <div className="absolute left-0 top-6 bottom-6 w-px opacity-20"
              style={{ background: 'linear-gradient(to bottom, #183B2E, #AAB6A5)' }} />

            <div className="space-y-5">
              {education.map((edu, i) => (
                <motion.div key={edu.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: i * 0.11, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* dot */}
                  <div className="absolute -left-10 md:-left-14 top-5">
                    <motion.div
                      whileInView={{ scale: [0, 1.3, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.11 + 0.2 }}
                      className={`w-5 h-5 rounded-full border-2 border-[#F5F1EB] shadow flex items-center justify-center ${edu.current ? 'bg-[#183B2E]' : 'bg-[#AAB6A5]'}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F5F1EB]" />
                    </motion.div>
                  </div>

                  <div className={`bg-white rounded-2xl border p-5 shadow-sm hover:shadow-md transition-all duration-300 ${edu.current ? 'border-[#183B2E]/25' : 'border-[#D9D0C5]/60'}`}>
                    {edu.current && (
                      <motion.span
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#183B2E] text-[#F5F1EB] mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#AAB6A5]" />
                        {e.current}
                      </motion.span>
                    )}
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${edu.current ? 'bg-[#183B2E]' : 'bg-[#F5F1EB] border border-[#D9D0C5]'}`}>
                        <GraduationCap size={17} className={edu.current ? 'text-[#F5F1EB]' : 'text-[#345747]'} />
                      </div>
                      <div>
                        <h3 className="font-serif text-base font-bold text-[#183B2E] leading-snug mb-1">{edu.degree}</h3>
                        <p className="text-sm font-semibold text-[#345747] mb-2">{edu.institution}</p>
                        <div className="flex flex-wrap gap-3 text-[11px] text-[#242824]/45">
                          <span className="flex items-center gap-1"><MapPin size={10} />{edu.location}</span>
                          <span className="flex items-center gap-1"><Calendar size={10} />{edu.period}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
