import { AnimatePresence, motion } from 'framer-motion'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { useState } from 'react'
import { GlassCard } from '../ui/GlassCard'
import { StorySection } from '../ui/StorySection'

const MotionDiv = motion.div
const MotionButton = motion.button

function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <AnimatePresence>
      <MotionDiv
        className="fixed inset-0 z-[60] grid place-items-center bg-black/70 px-4 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <MotionDiv
          className="w-full max-w-3xl rounded-3xl border border-white/20 bg-slate-950/85 p-6 shadow-[0_0_80px_rgba(34,211,238,0.18)] md:p-8"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(event) => event.stopPropagation()}
        >
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            className="h-48 w-full rounded-2xl border border-cyan-300/20 object-cover md:h-64"
          />

          <div className="mt-5 flex items-start justify-between gap-6">
            <div className="max-w-2xl">
              <h4 className="font-display text-3xl text-white">{project.name}</h4>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/70">
                {project.status}
              </p>
              <p className="mt-3 text-slate-300">{project.details}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-cyan-200/50 px-3 py-1 text-cyan-200"
            >
              Close
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-violet-300/30 bg-violet-400/10 px-3 py-1 text-xs text-violet-100"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-secondary inline-flex items-center gap-2" href={project.githubUrl} target="_blank" rel="noreferrer">
              <FaGithub />
              GitHub
            </a>
            <a className="btn-primary inline-flex items-center gap-2" href={project.liveUrl} target="_blank" rel="noreferrer">
              <FaExternalLinkAlt />
              Live Demo
            </a>
          </div>
        </MotionDiv>
      </MotionDiv>
    </AnimatePresence>
  )
}

export function ProjectsSection({ projects }) {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <StorySection id="projects" className="section-wrap" depth={40}>
      <h3 className="section-heading">{projects.heading}</h3>
      <p className="section-copy max-w-3xl">{projects.intro}</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {projects.items.map((project, idx) => (
          <MotionButton
            key={project.name}
            type="button"
            onClick={() => setActiveProject(project)}
            className="project-card text-left"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.52 }}
            whileHover={{ rotateX: -8, rotateY: 10, scale: 1.025, y: -4 }}
          >
            <GlassCard className="h-full p-6 card-interactive">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-cyan-200/70">
                {project.status}
              </p>
              <h4 className="mt-3 font-display text-2xl text-white">{project.name}</h4>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.short}</p>
            </GlassCard>
          </MotionButton>
        ))}
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </StorySection>
  )
}
