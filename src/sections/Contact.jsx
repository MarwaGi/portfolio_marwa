import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Download, ExternalLink } from 'lucide-react'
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

export default function Contact() {
  const { t } = useLang()

  return (
    <section id="contact" className="bg-[#183B2E]" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

          {/* Left — title only */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-5 h-px bg-[#AAB6A5]" />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#AAB6A5]">
                Contact
              </span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F5F1EB] leading-tight max-w-xs">
              Let's Build Something Meaningful Together.
            </h2>
          </motion.div>

          {/* Right — contacts grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-3"
          >
            {/* Contact items */}
            {[
              { icon: Mail,   value: personalInfo.email,    href: `mailto:${personalInfo.email}` },
              { icon: Phone,  value: personalInfo.phone,    href: `tel:${personalInfo.phone.replace(/\s/g,'')}` },
              { icon: MapPin, value: personalInfo.location, href: null },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
              >
                {item.href ? (
                  <a href={item.href}
                    className="flex items-center gap-3 group">
                    <item.icon size={14} className="text-[#AAB6A5] flex-shrink-0" />
                    <span className="text-sm text-[#F5F1EB]/75 group-hover:text-[#F5F1EB] transition-colors">
                      {item.value}
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center gap-3">
                    <item.icon size={14} className="text-[#AAB6A5] flex-shrink-0" />
                    <span className="text-sm text-[#F5F1EB]/75">{item.value}</span>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Divider */}
            <div className="w-full h-px bg-[#F5F1EB]/10 my-1" />

            {/* Social + CV */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex items-center gap-3 flex-wrap"
            >
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-[#F5F1EB]/65 hover:text-[#F5F1EB] transition-colors">
                <Li /> LinkedIn
              </a>
              <span className="text-[#F5F1EB]/20">·</span>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-[#F5F1EB]/65 hover:text-[#F5F1EB] transition-colors">
                <Gh /> GitHub
              </a>
              <span className="text-[#F5F1EB]/20">·</span>
              <motion.a
                href={personalInfo.cv} download="CV_Marwa_Mefteh.pdf"
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className="flex items-center gap-1.5 px-4 py-1.5 bg-[#F5F1EB] text-[#183B2E] text-xs font-bold rounded-full hover:bg-[#D9D0C5] transition-colors">
                <Download size={12} /> CV
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
