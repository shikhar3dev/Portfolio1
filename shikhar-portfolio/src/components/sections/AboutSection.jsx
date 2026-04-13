import { motion } from 'framer-motion'
import { GlassCard } from '../ui/GlassCard'
import { StorySection } from '../ui/StorySection'

const MotionH3 = motion.h3
const MotionDiv = motion.div

export function AboutSection({ about }) {
  return (
    <StorySection id="about" className="section-wrap" depth={30}>
      <MotionH3
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {about.heading}
      </MotionH3>
      <p className="section-copy max-w-4xl">{about.bio}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {about.cards.map((card, index) => (
          <MotionDiv
            key={card.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.55 }}
          >
            <GlassCard className="p-6 card-interactive">
              <h4 className="font-display text-xl text-white">{card.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{card.description}</p>
            </GlassCard>
          </MotionDiv>
        ))}
      </div>
    </StorySection>
  )
}
