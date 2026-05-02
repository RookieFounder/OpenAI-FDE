import { motion } from 'framer-motion'
import Section from './Section'

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
  viewport: { once: true, margin: '-80px' },
})

const message = `Hi [Name],

Your time at Thoughtworks caught my attention — specifically the enterprise deployments, not the consulting layer.

OpenAI is building its Forward Deployed Engineering team in Singapore. The role sits at the intersection of frontier AI and enterprise production systems. 50% travel, direct customer ownership, feedback loop into Research and Product.

The people who thrive here have shipped complex systems inside client environments and can hold a room with a CTO they've known for three weeks. That is a short list in APAC.

Worth a conversation if the timing is right.`

export default function Closing() {
  return (
    <Section sectionNumber="05" title="The message I would send" dark>

      {/* Outreach box */}
      <motion.div {...fadeUp(0)}>
        <div
          style={{
            border: '1px solid rgba(255, 255, 255, 0.15)',
            padding: 48,
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              lineHeight: 2,
              color: 'rgba(255, 255, 255, 0.85)',
              whiteSpace: 'pre-wrap',
            }}
          >
            {message}
          </p>
        </div>

        <p
          style={{
            fontSize: 13,
            fontStyle: 'italic',
            lineHeight: 1.7,
            color: 'rgba(255, 255, 255, 0.4)',
            marginTop: 20,
          }}
        >
          No job description attached. No pressure applied.<br />
          Specific enough to be credible —<br />
          open enough to create curiosity.
        </p>
      </motion.div>

      {/* Final statement */}
      <motion.div {...fadeUp(0.15)} style={{ marginTop: 80 }}>
        <p
          style={{
            fontSize: 52,
            fontWeight: 300,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            color: '#ffffff',
          }}
        >
          This brief took one evening.<br />
          The thinking took ten years.
        </p>

        <p
          style={{
            fontSize: 16,
            fontWeight: 400,
            lineHeight: 1.6,
            color: 'rgba(255, 255, 255, 0.5)',
            marginTop: 32,
            maxWidth: 560,
          }}
        >
          I applied for the FDE Recruiter role because the quality of this team
          depends entirely on the quality of how it is built.
          I know how to build it.
        </p>

        <p
          style={{
            fontSize: 14,
            color: 'rgba(255, 255, 255, 0.35)',
            marginTop: 48,
            lineHeight: 1.8,
          }}
        >
          Parveen · Global Talent Lead · Singapore · 2026<br />
          github.com/rookiefounder · linkedin.com/in/pjha18
        </p>
      </motion.div>

      {/* Terminal line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-80px' }}
        style={{
          height: 1,
          background: 'rgba(255, 255, 255, 0.15)',
          marginTop: 80,
          transformOrigin: 'left',
        }}
      />

    </Section>
  )
}
