import { motion } from 'framer-motion'
import { GlassCard } from '../ui/GlassCard'
import { StorySection } from '../ui/StorySection'

const MotionDiv = motion.div

export function SkillsSection({ skills }) {
  return (
    <StorySection id="skills" className="section-wrap" depth={36}>
      <h3 className="section-heading">{skills.heading}</h3>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {skills.categories.map((group, idx) => (
          <MotionDiv
            key={group.name}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: idx * 0.09 }}
          >
            <GlassCard className="h-full p-6 card-interactive">
              <h4 className="font-display text-xl text-violet-100">{group.name}</h4>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {group.items.map((skill) => {
                  const Icon = skill.icon

                  return (
                    <MotionDiv
                      key={skill.label}
                      whileHover={{ scale: 1.06, y: -3 }}
                      className="skill-chip"
                    >
                      <Icon className="text-lg text-cyan-200" />
                      <span>{skill.label}</span>
                    </MotionDiv>
                  )
                })}
              </div>
            </GlassCard>
          </MotionDiv>
        ))}
      </div>
    </StorySection>
  )
}
