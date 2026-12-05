import './App.css'
import HeroSectionV3 from './Components/HeroSectionV3'

import About from './Components/About'
import Skills from './Components/Skills'
import ContactV2 from './Components/ContactV2'
import LandingPage from './landing/LandingSection'
import HowHeWorks from './landing/HowHeWorks'
import { motion,useScroll,useTransform } from 'framer-motion'
import { useRef } from 'react'
import SkillsHighlights from './landing/SkillsHighlight'
import AboutMe from './landing/AboutMe'
import Projects from './landing/Projects'
import FooterContact from './landing/FooterContact'
function App() {
const containerRef = useRef(null)

const { scrollYProgress } = useScroll()

  return (
    <div ref={containerRef}  className="mx-auto w-full max-w-[1440px]">
      <motion.span
        className="fixed left-0 top-0 z-50 block h-0.5 w-full origin-left bg-primary"
        style={{ scaleX: scrollYProgress }}
      />
       <LandingPage/>
       <HowHeWorks/>
       <SkillsHighlights/>
       <AboutMe/>
       <Projects/>
       <FooterContact/>
    </div>
  )
}

export default App
