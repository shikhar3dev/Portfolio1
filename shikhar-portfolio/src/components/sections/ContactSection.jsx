import { motion } from 'framer-motion'
import { GlassCard } from '../ui/GlassCard'
import { StorySection } from '../ui/StorySection'

const MotionLink = motion.a

export function ContactSection({ contact }) {
  return (
    <StorySection id="contact" className="section-wrap pb-20" depth={34}>
      <h3 className="section-heading">{contact.heading}</h3>
      <p className="section-copy max-w-3xl">{contact.copy}</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <GlassCard className="p-6 card-interactive">
          <form className="grid gap-4">
            <input className="contact-input" type="text" placeholder="Your Name" />
            <input className="contact-input" type="email" placeholder="Your Email" />
            <textarea
              className="contact-input min-h-32"
              placeholder="Tell me what you are building..."
            />
            <button className="btn-primary w-fit" type="submit">
              Send Message
            </button>
          </form>
        </GlassCard>

        <GlassCard className="p-6 card-interactive">
          <h4 className="font-display text-2xl text-white">Direct Connect</h4>
          <a className="mt-4 inline-block text-cyan-200 hover:text-cyan-100" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>

          <div className="mt-6 flex flex-wrap gap-3">
            {contact.social.map((item) => {
              const Icon = item.icon
              return (
                <MotionLink
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -4, scale: 1.04 }}
                  className="social-pill"
                >
                  <Icon />
                  <span>{item.label}</span>
                </MotionLink>
              )
            })}
          </div>
        </GlassCard>
      </div>
    </StorySection>
  )
}
