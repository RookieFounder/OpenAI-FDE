import { motion } from 'framer-motion'

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: 'easeOut' },
  viewport: { once: true, margin: '-60px' },
})

const message = `Hi [Name],

Your time at Thoughtworks caught my attention — specifically the enterprise deployments, not the consulting layer.

OpenAI is building its Forward Deployed Engineering team in Singapore. The role sits at the intersection of frontier AI and enterprise production systems. 50% travel, direct customer ownership, feedback loop into Research and Product.

The people who thrive here have shipped complex systems inside client environments and can hold a room with a CTO they met three weeks ago. That is a short list in APAC.

Worth a conversation if the timing is right.`

export default function Closing() {
  return (
    <section
      id="outreach"
      style={{
        background: '#111111',
        padding: '100px 40px',
        textAlign: 'center',
      }}
    >
      {/* Section label */}
      <motion.div {...fadeUp(0)}>
        <p
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: 'rgba(255,255,255,0.4)',
            marginBottom: 16,
          }}
        >
          05
        </p>
        <h2
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.02em',
          }}
        >
          The message I would send
        </h2>
      </motion.div>

      {/* Outreach block */}
      <motion.div {...fadeUp(0.1)}>
        <div
          style={{
            maxWidth: 620,
            margin: '48px auto 0',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 16,
            padding: 48,
            textAlign: 'left',
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              lineHeight: 2,
              color: 'rgba(255,255,255,0.85)',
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
            color: 'rgba(255,255,255,0.35)',
            marginTop: 20,
            lineHeight: 1.7,
          }}
        >
          No job description attached. No pressure applied.<br />
          Specific enough to be credible — open enough to create curiosity.
        </p>
      </motion.div>

      {/* Final statement */}
      <motion.div {...fadeUp(0.2)} style={{ marginTop: 100 }}>
        <p
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: '#ffffff',
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            maxWidth: 700,
            margin: '0 auto',
          }}
        >
          This brief took one evening.<br />
          The thinking took ten years.
        </p>

        <p
          style={{
            fontSize: 18,
            color: 'rgba(255,255,255,0.55)',
            marginTop: 28,
            maxWidth: 520,
            marginInline: 'auto',
            lineHeight: 1.6,
          }}
        >
          I applied for the FDE Recruiter role because the quality of this team
          depends entirely on the quality of how it is built.
        </p>

        <div style={{ marginTop: 48, lineHeight: 2 }}>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.35)' }}>
            Parveen · Global Talent Lead · Singapore · 2026
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 4 }}>
            <a
              href="https://github.com/rookiefounder"
              target="_blank"
              rel="noopener noreferrer"
              className="closing-link"
              style={{ fontSize: 14 }}
            >
              github.com/rookiefounder
            </a>
            <a
              href="https://www.linkedin.com/in/pjha18/"
              target="_blank"
              rel="noopener noreferrer"
              className="closing-link"
              style={{ fontSize: 14 }}
            >
              linkedin.com/in/pjha18
            </a>
          </div>
        </div>
      </motion.div>

      {/* Terminal line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-60px' }}
        style={{
          height: 1,
          background: 'rgba(255,255,255,0.12)',
          maxWidth: 200,
          margin: '64px auto 0',
          transformOrigin: 'center',
        }}
      />
    </section>
  )
}
