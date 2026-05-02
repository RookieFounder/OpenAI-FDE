import { motion } from 'framer-motion'
import Hero from './components/Hero'
import Section from './components/Section'
import Diagnosis from './components/Diagnosis'
import TalentMap from './components/TalentMap'
import Archetypes from './components/Archetypes'
import HiringApproach from './components/HiringApproach'
import Closing from './components/Closing'

const navFade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

function Nav() {
  return (
    <motion.nav
      variants={navFade}
      initial="initial"
      animate="animate"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 60,
        background: 'var(--color-bg)',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingInline: 'var(--gutter)',
        zIndex: 100,
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-text-primary)' }}>
        OpenAI FDE · Talent Brief
      </span>
      <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
        By Parveen · Recruiter Application · Singapore
      </span>
    </motion.nav>
  )
}


export default function App() {
  return (
    <>
      <Nav />

      {/* 60px offset so content clears the fixed nav */}
      <div style={{ paddingTop: 60 }}>

        <Hero />

        <Diagnosis />

        <TalentMap />

        <Archetypes />
        <HiringApproach />

        <Closing />

      </div>
    </>
  )
}
