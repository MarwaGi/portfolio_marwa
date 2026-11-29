import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, ChevronDown, ChevronUp, Briefcase } from 'lucide-react'
import SectionLabel from '../components/SectionLabel'
import { useLang } from '../i18n/LangContext'
import { experiences } from '../data/portfolio'

function Card({ exp, index }) {
  const [open, setOpen] = useState(index === 0)
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-10 md:pl-14"
    >
      {/* dot */}
      <div className="absolute left-0 top-6">
        <motion.div
          whileInView={{ scale: [0, 1.2, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
          className="w-5 h-5 rounded-full border-2 border-[#F5F1EB] shadow flex items-center justify-center"
          style={{ backgroundColor: exp.color }}>
          <div className="w-1.5 h-1.5 rounded-full bg-[#F5F1EB]" />
        </motion.div>
      </div>

      <div className="bg-white rounded-2xl border border-[#D9D0C5]/60 overflow-hidden shadow-sm hover:shadow-md transition-shadow mb-5">
        <button onClick={() => setOpen(v => !v)} className="w-full text-left p-5 focus:outline-none">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white"
                  style={{ backgroundColor: exp.color }}>{exp.type}</span>
                <span className="flex items-center gap-1 text-[11px] text-[#242824]/45">
                  <Calendar size={11} />{exp.period}
                </span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#183B2E] mb-1">{exp.role}</h3>
              <div className="flex items-center gap-1 text-sm text-[#345747] font-medium mb-1">
                <Briefcase size={12} className="flex-shrink-0" />{exp.company}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#242824]/40">
                <MapPin size={10} />{exp.location}
              </div>
            </div>
            <div className="flex-shrink-0 mt-1 text-[#242824]/35">
              {open ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
            </div>
          </div>
        </button>

        <motion.div
          initial={false}
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.32, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className="px-5 pb-5">
            <div className="pt-4 border-t border-[#D9D0C5]/40 space-y-2 mb-4">
              {exp.description.map((item, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-2 text-sm text-[#242824]/68">
                  <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: exp.color }} />
                  {item}
                </motion.div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {exp.tags.map(tag => (
                <span key={tag} className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border"
                  style={{ borderColor: exp.color + '45', color: exp.color, backgroundColor: exp.color + '0D' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const { t } = useLang()
  const e = t.experience
  return (
    <section id="experience" className="section-padding bg-[#F5F1EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <SectionLabel>{e.label}</SectionLabel>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#183B2E] leading-tight mb-5">
                {e.title.split('\n').map((l, i) => <span key={i}>{l}{i === 0 && <br />}</span>)}
              </h2>
              <p className="text-[#242824]/55 leading-relaxed text-sm">{e.subtitle}</p>
            </motion.div>
          </div>
          <div className="relative">
            <div className="absolute left-0 top-6 bottom-6 w-px opacity-20"
              style={{ background: 'linear-gradient(to bottom, #183B2E, #345747, #AAB6A5)' }} />
            {experiences.map((exp, i) => <Card key={exp.id} exp={exp} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
