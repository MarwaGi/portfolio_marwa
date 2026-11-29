import { motion } from 'framer-motion'
import { Code, Layers, BarChart3, Database, Server } from 'lucide-react'
import SectionLabel from '../components/SectionLabel'
import { useLang } from '../i18n/LangContext'
import { skillCategories } from '../data/portfolio'

const icons = { Code, Layers, BarChart3, Database, Server }

export default function Skills() {
  const { t } = useLang()
  const s = t.skills
  return (
    <section id="skills" className="section-padding bg-[#F5F1EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-2xl mb-14">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <SectionLabel>{s.label}</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#183B2E] leading-tight mb-4">{s.title}</h2>
            <p className="text-[#242824]/55 leading-relaxed">{s.subtitle}</p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => {
            const Icon = icons[cat.icon]
            return (
              <motion.div key={cat.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, boxShadow: '0 12px 32px #183B2E10' }}
                className="bg-white rounded-2xl p-6 border border-[#D9D0C5]/60 hover:border-[#183B2E]/20 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#183B2E]/8 flex items-center justify-center group-hover:bg-[#183B2E] transition-colors duration-300">
                    {Icon && <Icon size={17} className="text-[#183B2E] group-hover:text-[#F5F1EB] transition-colors duration-300" />}
                  </div>
                  <h3 className="font-serif text-sm font-bold text-[#183B2E]">{cat.name}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill, j) => (
                    <motion.span key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 + j * 0.04 }}
                      whileHover={{ scale: 1.08, backgroundColor: '#183B2E', color: '#F5F1EB', borderColor: '#183B2E' }}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F5F1EB] text-[#345747] border border-[#D9D0C5] transition-all duration-200 cursor-default">
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center text-xs text-[#242824]/30 italic">{s.note}</motion.p>
      </div>
    </section>
  )
}
