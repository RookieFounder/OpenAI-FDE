import { motion } from 'framer-motion'
import Section from './Section'

const archetypes = [
  {
    letter: 'A',
    name: 'The Thoughtworks Veteran',
    tag: 'Highest Fit',
    descriptor: 'Embedded engineering meets enterprise delivery',
    body: '4–7 years at Thoughtworks or equivalent. Has coded inside client environments, navigated org politics, presented to CTOs. Burned out on legacy stack work. Ready for something frontier.',
    conversion: 'OpenAI brand + working with genuinely novel models. Most interesting engineering work available in APAC right now.',
    risk: "Accustomed to structured delivery. OpenAI's ambiguity may feel like missing process, not freedom.",
  },
  {
    letter: 'B',
    name: 'The GovTech Alumnus',
    tag: 'Undervalued Signal',
    descriptor: 'Production systems in the hardest compliance environment in the region',
    body: '2–5 years at GovTech Singapore or equivalent. Shipped real systems under regulatory scrutiny, managed senior stakeholders, operated with mission clarity. Ready for private sector upside.',
    conversion: 'Mission alignment is frictionless. Equity and comp represent a genuine step-change.',
    risk: 'LLM exposure may be limited. Screen for learning velocity, not current knowledge.',
  },
  {
    letter: 'C',
    name: 'The Regional Startup Engineer',
    tag: 'High Ceiling',
    descriptor: 'Built everything, talked to every customer, shipped under pressure',
    body: 'Technical lead or founding engineer at a Series A/B APAC startup. Has done the full stack of FDE work without the title. Grab ecosystem alumni who went to startups.',
    conversion: "OpenAI's resources open doors they couldn't open alone. The credibility step-up is the pitch.",
    risk: 'Evaluate whether they want to build or lead. FDE requires both simultaneously.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2 } },
}

const row = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function DataPoint({ label, value }) {
  return (
    <div>
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          color: 'var(--color-text-secondary)',
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: 14,
          fontWeight: 400,
          lineHeight: 1.6,
          color: 'var(--color-text-primary)',
          marginTop: 6,
        }}
      >
        {value}
      </p>
    </div>
  )
}

function ArchetypeRow({ letter, name, tag, descriptor, body, conversion, risk }) {
  return (
    <motion.div variants={row}>
      <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)' }} />

      <div
        className="archetype-row"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2.25fr 1.75fr',
          gap: 'var(--gutter)',
          paddingBlock: 48,
          alignItems: 'start',
        }}
      >
        {/* Column 1 — letter */}
        <p
          style={{
            fontSize: 80,
            fontWeight: 200,
            lineHeight: 1,
            color: 'var(--color-text-secondary)',
            opacity: 0.3,
          }}
        >
          {letter}
        </p>

        {/* Column 2 — profile */}
        <div>
          <p style={{ fontSize: 22, fontWeight: 500, color: 'var(--color-text-primary)', lineHeight: 'var(--leading-tight)' }}>
            {name}
          </p>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--color-text-secondary)',
              marginTop: 8,
            }}
          >
            {tag}
          </p>
          <p style={{ fontSize: 15, fontWeight: 400, color: 'var(--color-text-secondary)', marginTop: 16 }}>
            {descriptor}
          </p>
          <p style={{ fontSize: 15, fontWeight: 400, lineHeight: 1.7, color: 'var(--color-text-secondary)', marginTop: 12 }}>
            {body}
          </p>
        </div>

        {/* Column 3 — data points */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <DataPoint label="Conversion lever" value={conversion} />
          <DataPoint label="Risk" value={risk} />
        </div>
      </div>
    </motion.div>
  )
}

export default function Archetypes() {
  return (
    <Section sectionNumber="03" title="Three profiles worth pursuing">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        {archetypes.map((a) => (
          <ArchetypeRow key={a.letter} {...a} />
        ))}

        {/* closing border */}
        <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)' }} />
      </motion.div>
    </Section>
  )
}
