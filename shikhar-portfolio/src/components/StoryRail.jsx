import { motion } from 'framer-motion'
import { portfolioData } from '../config/portfolioData'

const MotionDiv = motion.div

export function StoryRail({ progress }) {
  return (
    <aside className="story-rail hidden lg:flex" aria-hidden="true">
      <div className="story-rail-track">
        <MotionDiv className="story-rail-progress" style={{ scaleY: progress }} />
      </div>
      <div className="story-rail-labels">
        {portfolioData.navigation.storyChapters.map((chapter) => (
          <span key={chapter}>{chapter}</span>
        ))}
      </div>
    </aside>
  )
}
