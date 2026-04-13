import { motion } from 'framer-motion'
import { portfolioData } from '../config/portfolioData'

const MotionDiv = motion.div
const MotionH1 = motion.h1
const MotionP = motion.p

export function LoadingScreen() {
  const loadingContent = portfolioData.loading

  return (
    <MotionDiv
      className="fixed inset-0 z-[70] grid place-items-center bg-[#04040B]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7 } }}
    >
      <div className="w-[min(42rem,92vw)] space-y-6 rounded-3xl border border-cyan-300/25 bg-slate-950/70 p-7 text-left shadow-[0_0_60px_rgba(34,211,238,0.18)]">
        <MotionH1
          className="font-display text-2xl uppercase tracking-[0.2em] text-cyan-200 md:text-3xl"
          initial={{ letterSpacing: '0.8em', opacity: 0 }}
          animate={{ letterSpacing: '0.2em', opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          {loadingContent.title}
        </MotionH1>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-violet-200/80">
          {loadingContent.identityLine}
        </p>

        <div className="space-y-2 font-mono text-sm text-cyan-100/90">
          {loadingContent.bootLines.map((line, index) => (
            <MotionP
              key={line}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + index * 0.2 }}
            >
              {line}
            </MotionP>
          ))}
        </div>

        <MotionDiv
          className="mx-auto h-[2px] w-72 overflow-hidden rounded-full bg-white/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <MotionDiv
            className="h-full bg-gradient-to-r from-cyan-300 to-violet-400"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />
        </MotionDiv>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-100/70">
          {loadingContent.runtimeLine}
        </p>
      </div>
    </MotionDiv>
  )
}
