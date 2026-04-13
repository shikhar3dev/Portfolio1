import { motion } from 'framer-motion'
import { useTypewriter } from '../../hooks/useTypewriter'
import { StorySection } from '../ui/StorySection'

const MotionAnchor = motion.a

export function HeroSection({ personal }) {
  const typedText = useTypewriter(personal.typingWords)

  return (
    <StorySection
      id="hero"
      className="relative min-h-screen overflow-hidden px-6 pb-20 pt-28 md:px-10"
      depth={18}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-10">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="font-display text-xs uppercase tracking-[0.45em] text-cyan-200/85"
        >
          {personal.heroTagline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="max-w-4xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl"
        >
          {personal.name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.75 }}
          className="max-w-3xl text-xl text-cyan-100/85 lg:text-3xl"
        >
          {personal.title}
        </motion.h2>

        <p className="max-w-3xl text-balance text-base leading-relaxed text-slate-300 md:text-lg">
          {personal.subtitle}
        </p>

        <div className="font-mono text-sm text-violet-200 md:text-base">
          &gt; {typedText}
          <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-cyan-300 align-middle" />
        </div>

        <div className="flex flex-wrap gap-4">
          <MotionAnchor whileHover={{ y: -3, scale: 1.02 }} href={personal.ctaPrimary.href} className="btn-primary">
            {personal.ctaPrimary.label}
          </MotionAnchor>
          <MotionAnchor whileHover={{ y: -2, scale: 1.02 }} href={personal.ctaSecondary.href} className="btn-secondary">
            {personal.ctaSecondary.label}
          </MotionAnchor>
        </div>
      </div>
    </StorySection>
  )
}
