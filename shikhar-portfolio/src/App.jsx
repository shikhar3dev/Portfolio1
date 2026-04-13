import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { ChatAssistant } from './components/ChatAssistant'
import { CustomCursor } from './components/CustomCursor'
import { LoadingScreen } from './components/LoadingScreen'
import { Navbar } from './components/Navbar'
import { StoryRail } from './components/StoryRail'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { HeroSection } from './components/sections/HeroSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { portfolioData } from './config/portfolioData'

const SceneCanvas = lazy(() => import('./components/SceneCanvas').then((mod) => ({ default: mod.SceneCanvas })))
const MotionDiv = motion.div
const MotionMain = motion.main

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSceneReady, setIsSceneReady] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.25 })

  const sceneY = useTransform(smoothProgress, [0, 1], [0, -160])
  const sceneScale = useTransform(smoothProgress, [0, 1], [1, 1.08])
  const sceneOpacity = useTransform(smoothProgress, [0, 1], [1, 0.8])
  const uiY = useTransform(smoothProgress, [0, 1], [0, 70])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const defer = window.requestIdleCallback
      ? window.requestIdleCallback(() => setIsSceneReady(true), { timeout: 1200 })
      : setTimeout(() => setIsSceneReady(true), 450)

    return () => {
      if (typeof defer === 'number') {
        clearTimeout(defer)
      } else if (window.cancelIdleCallback) {
        window.cancelIdleCallback(defer)
      }
    }
  }, [])

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    setScrollProgress(latest)
  })

  const data = useMemo(() => portfolioData, [])

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>
      <CustomCursor />

      <div className="app-shell">
        <div className="background-gradient" />
        <div className="background-grid" />

        <MotionDiv
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{ y: sceneY, scale: sceneScale, opacity: sceneOpacity }}
        >
          {isSceneReady && (
            <Suspense fallback={null}>
              <SceneCanvas scrollProgress={scrollProgress} />
            </Suspense>
          )}
        </MotionDiv>

        <Navbar />
        <StoryRail progress={smoothProgress} />
        <MotionMain style={{ y: uiY }}>
          <HeroSection personal={data.personal} />
          <AboutSection about={data.about} />
          <SkillsSection skills={data.skills} />
          <ProjectsSection projects={data.projects} />
          <ContactSection contact={data.contact} />
        </MotionMain>
        <ChatAssistant />
      </div>
    </>
  )
}

export default App
