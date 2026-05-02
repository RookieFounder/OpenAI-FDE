import { motion } from 'framer-motion'
import Hero from './components/Hero'
import Diagnosis from './components/Diagnosis'
import TalentMap from './components/TalentMap'
import Archetypes from './components/Archetypes'
import HiringApproach from './components/HiringApproach'
import Closing from './components/Closing'

const navLinks = [
  { label: 'Overview',   href: '#overview'   },
  { label: 'Talent Map', href: '#talent-map' },
  { label: 'Archetypes', href: '#archetypes' },
  { label: 'Approach',   href: '#approach'   },
  { label: 'Outreach',   href: '#outreach'   },
]

function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 56,
        background: '#111111',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingInline: 'var(--gutter)',
        zIndex: 100,
      }}
    >
      {/* Left */}
      <span style={{ fontSize: 14, fontWeight: 600, color: '#ffffff', whiteSpace: 'nowrap' }}>
        FDE Hiring Brief · OpenAI Singapore
      </span>

      {/* Center */}
      <div
        className="nav-center-links"
        style={{ display: 'flex', gap: 32, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}
      >
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className="nav-link">
            {link.label}
          </a>
        ))}
      </div>

      {/* Right */}
      <button className="nav-pill">Parveen's Application</button>
    </motion.nav>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <div className="page-content">
        <Hero />
        <div className="sections-wrapper">
          <Diagnosis />
          <TalentMap />
          <Archetypes />
          <HiringApproach />
        </div>
        <Closing />
      </div>
    </>
  )
}
