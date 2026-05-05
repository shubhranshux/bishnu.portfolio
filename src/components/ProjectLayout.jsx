import { motion } from 'framer-motion'
import { ExternalLink, GitBranch } from 'lucide-react'
import ProjectBackButton from './ProjectBackButton.jsx'

function Section({ delay, children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: delay ?? 0 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function ProjectLayout({
  title,
  year,
  liveUrl,
  githubUrl,
  imageSrc,
  imageAlt,
  overview,
  technologies,
  features,
  themeColor,
}) {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#ededed]">
      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-28">

        {/* Back Button */}
        <div className="mb-12">
          <ProjectBackButton />
        </div>

        {/* Project Header */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6"
          >
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight leading-none">
                {title}
              </h1>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 flex-wrap mt-0">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-none hover:shadow-[0_0_16px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 hover:scale-105 active:scale-95 text-white transition-all duration-200"
                style={{ backgroundColor: themeColor }}
              >
                <ExternalLink size={14} />
                Live URL
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-none border border-white/10 hover:bg-white/5 hover:border-white/20 transition-all duration-200"
              >
                <GitBranch size={14} />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>

        {/* Hero Image — premium framing */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="mb-16 relative"
        >
          {/* Soft glow behind image */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[10%] top-[10%] bottom-0 rounded-3xl blur-[80px] opacity-20 pointer-events-none"
            style={{ backgroundColor: themeColor }}
          />

          {/* Image frame */}
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[20px] ring-1 ring-white/[0.07]"
            style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-auto object-cover transition-transform duration-500 hover:scale-[1.02]"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
        </motion.div>

        {/* Overview */}
        <Section className="mb-20 max-w-3xl mx-auto">
          <h2 className="text-base font-mono uppercase tracking-widest mb-6" style={{ color: themeColor }}>
            Overview
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-[#a1a1aa]">
            {overview}
          </p>
        </Section>

        {/* Divider */}
        <div className="border-t border-white/[0.08] mb-20" />

        {/* Technologies + Features */}
        <div className="grid md:grid-cols-2 gap-20 mb-20 max-w-3xl mx-auto">
          <Section>
            <h2 className="text-base font-mono uppercase tracking-widest mb-8" style={{ color: themeColor }}>
              Technologies
            </h2>
            <ul className="flex flex-col gap-3">
              {technologies.map((tech, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-[#ededed] text-base font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: themeColor }} />
                  {tech}
                </li>
              ))}
            </ul>
          </Section>

          <Section delay={0.1} className="md:pl-10">
            <h2 className="text-base font-mono uppercase tracking-widest mb-8" style={{ color: themeColor }}>
              Features
            </h2>
            <ul className="flex flex-col gap-3">
              {features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-[#ededed] text-base font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: themeColor }} />
                  {feat}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Bottom CTA */}
        <Section className="border-t border-white/[0.08] pt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-[#a1a1aa] text-sm">Want to see the live version?</p>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-none hover:shadow-[0_0_16px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 hover:scale-105 active:scale-95 text-white transition-all duration-200 w-full sm:w-auto justify-center"
            style={{ backgroundColor: themeColor }}
          >
            <ExternalLink size={14} />
            Open Live App
          </a>
        </Section>

      </div>
    </main>
  )
}
