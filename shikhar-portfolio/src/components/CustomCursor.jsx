import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

const MotionDiv = motion.div

export function CustomCursor() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 280, damping: 24 })
  const springY = useSpring(y, { stiffness: 280, damping: 24 })
  const [trail, setTrail] = useState([])

  useEffect(() => {
    const update = (event) => {
      x.set(event.clientX - 12)
      y.set(event.clientY - 12)

      const point = {
        id: `${event.timeStamp}-${event.clientX}`,
        x: event.clientX,
        y: event.clientY,
      }

      setTrail((prev) => [...prev.slice(-10), point])
    }

    window.addEventListener('mousemove', update)
    return () => window.removeEventListener('mousemove', update)
  }, [x, y])

  return (
    <>
      {trail.map((item, index) => (
        <span
          key={item.id}
          className="pointer-events-none fixed z-[49] hidden rounded-full bg-cyan-300/40 blur-[1px] md:block"
          style={{
            left: item.x - 4,
            top: item.y - 4,
            width: `${6 - Math.min(4, index * 0.35)}px`,
            height: `${6 - Math.min(4, index * 0.35)}px`,
            opacity: 0.1 + index * 0.06,
            transition: 'opacity 280ms linear',
          }}
        />
      ))}
      <MotionDiv
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-6 w-6 rounded-full border border-cyan-300/80 bg-[#041520] shadow-[0_0_24px_rgba(34,211,238,0.9)] md:block"
        style={{ x: springX, y: springY }}
      />
    </>
  )
}
