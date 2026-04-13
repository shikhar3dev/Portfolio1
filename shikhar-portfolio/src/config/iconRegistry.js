import { FaEnvelope, FaGithub, FaLinkedin, FaNodeJs, FaPython, FaReact } from 'react-icons/fa'
import {
  SiDocker,
  SiFastapi,
  SiFramer,
  SiMongodb,
  SiOpenai,
  SiPostgresql,
  SiPytorch,
  SiTailwindcss,
  SiTensorflow,
  SiThreedotjs,
  SiTypescript,
} from 'react-icons/si'

// Icon keys used in siteContent.js map to actual icon components here.
export const iconRegistry = {
  python: FaPython,
  pytorch: SiPytorch,
  tensorflow: SiTensorflow,
  openai: SiOpenai,
  react: FaReact,
  typescript: SiTypescript,
  three: SiThreedotjs,
  framer: SiFramer,
  tailwind: SiTailwindcss,
  node: FaNodeJs,
  fastapi: SiFastapi,
  postgres: SiPostgresql,
  mongo: SiMongodb,
  docker: SiDocker,
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
}
