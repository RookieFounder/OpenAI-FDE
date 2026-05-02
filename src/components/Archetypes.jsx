import { motion } from 'framer-motion'
import Section from './Section'

const archetypes = [
  {
    letter: 'A',
    letterColor: '#2d6a4f',
    name: 'The Thoughtworks Veteran',
    tag: 'Highest Fit',
    tagColor: '#2d6a4f',
    descriptor: 'Embedded engineering meets enterprise delivery',
    body: '4–7 years at Thoughtworks or equivalent. Has coded inside client environments, navigated org politics, presented to CTOs. Burned out on legacy stack work. Ready for something at the frontier.',
    conversion: 'OpenAI brand plus working with genuinely novel models. Most technically interesting deployment work available in APAC right now.',
    risk: "Accustomed to structured delivery frameworks. OpenAI's ambiguity may feel like absent process rather than intentional freedom.",
  },
  {
    letter: 'B',
    letterColor: '#1a3a5c',
    name: 'The GovTech Alumnus',
    tag: 'Undervalued Signal',
    tagColor: '#1a3a5c',
    descriptor: 'Production systems in the hardest compliance environment in the region',
    body: '2–5 years at GovTech Singapore or equivalent. Shipped real systems under regulatory scrutiny, managed senior stakeholders, operated with mission clarity. Ready for private sector upside.',
    conversion: 'Mission alignment is frictionless — they already think about societal impact. Equity and comp represent a genuine step-change.',
    risk: 'LLM exposure may be limited. Screen for learning velocity, not current knowledge.',
  },
  {
    letter: 'C',
    letterColor: '#8f3a3a',
    name: 'The Regional Startup Engineer',
    tag: 'High Ceiling',
    tagColor: '#8f3a3a',
    descriptor: 'Built everything, talked to every customer, shipped under pressure',
    body: 'Technical lead or founding engineer at a Series A/B APAC startup deploying AI into enterprise. Has done the full stack of FDE without the title. Grab ecosystem alumni who moved to startups.',
    conversion: "OpenAI's resources open enterprise doors they could not open alone. The credibility step-up is the entire pitch.",
    risk: 'Evaluate whether they want to build or lead. FDE requires both simultaneously.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2 } },
}

const row = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

function DataPoint({ label, value }) {
  return (
    <div>
      <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
        {label}
      </p>
      <p style={{ fontSize: 14, color: 'var(--color-text-primary)', marginTop: 6, lineHeight: 1.6 }}>
        {value}
      </p>
    </div>
  )
}

export default function Archetypes() {
  return (
    <Section
      id="archetypes"
      sectionNumber="03"
      title="Three profiles worth pursuing"
      subtitle="Ranked by fit for this specific role and market."
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        {archetypes.map((a, i) => (
          <motion.div key={a.letter} variants={row}>
            {i > 0 && (
              <hr style={{ border: 'none', borderTop: '1px solid var(--color-divider)' }} />
            )}
            <div
              className="archetype-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '15% 50% 35%',
                paddingBlock: 36,
                alignItems: 'start',
              }}
            >
              {/* Col 1 — letter */}
              <p style={{ fontSize: 80, fontWeight: 700, lineHeight: 1, color: a.letterColor, opacity: 0.22 }}>
                {a.letter}
              </p>

              {/* Col 2 — profile */}
              <div style={{ paddingRight: 32 }}>
                <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 'var(--leading-tight)' }}>
                  {a.name}
                </p>
                <p style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: a.tagColor, marginTop: 8 }}>
                  {a.tag}
                </p>
                <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', marginTop: 14 }}>
                  {a.descriptor}
                </p>
                <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.75, marginTop: 10 }}>
                  {a.body}
                </p>
              </div>

              {/* Col 3 — data points */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <DataPoint label="Conversion lever" value={a.conversion} />
                <DataPoint label="Risk" value={a.risk} />
              </div>
            </div>
          </motion.div>
        ))}

        <hr style={{ border: 'none', borderTop: '1px solid var(--color-divider)' }} />
      </motion.div>
    </Section>
  )
}
