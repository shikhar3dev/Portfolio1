import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const MotionSection = motion.section

export function StorySection({ id, className = '', children, depth = 24 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'end 15%'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.7, 1], [0.2, 1, 1, 0.4])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [depth, 0, -depth * 0.4])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.97])

  return (
    <MotionSection ref={ref} id={id} className={className} style={{ opacity, y, scale }}>
      {children}
    </MotionSection>
  )
}
