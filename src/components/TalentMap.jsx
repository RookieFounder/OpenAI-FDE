import { motion } from 'framer-motion'
import Section from './Section'

const tiers = [
  {
    label: 'Direct Archetypes',
    labelColor: '#2d6a4f',
    companies: ['Thoughtworks Singapore', 'Palantir Singapore', 'GovTech Singapore alumni'],
    strike: false,
  },
  {
    label: 'High-Conversion Adjacents',
    labelColor: '#1a3a5c',
    companies: [
      'Grab / Sea Group (platform engineers)',
      'Stripe / Twilio APAC (deployment engineers)',
      'Singtel / Large Telcos',
      'System Integrators (selective)',
      'Series A/B APAC AI startups',
    ],
    strike: false,
    note: 'SI candidates need careful screening — delivery discipline is high, but customer ownership mindset varies.',
  },
  {
    label: 'Common Mistake',
    labelColor: '#8f3a3a',
    companies: [
      'FAANG L5/L6 APAC (without deployment filter)',
      'Cloud vendor pre-sales SEs (AWS, GCP, Azure)',
    ],
    strike: true,
  },
]

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
  viewport: { once: true, margin: '-60px' },
})

export default function TalentMap() {
  return (
    <Section
      id="talent-map"
      sectionNumber="02"
      title="Where the real pool lives"
      subtitle="APAC-specific. Estimated 300–500 genuine archetypes in the region."
    >
      <div
        className="talent-map-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '45% 55%',
          gap: 48,
          alignItems: 'start',
        }}
      >
        {/* Left — tiers */}
        <motion.div {...fadeUp(0)}>
          {tiers.map((tier, i) => (
            <div key={tier.label}>
              {i > 0 && (
                <hr style={{ border: 'none', borderTop: '1px solid var(--color-divider)', margin: '20px 0' }} />
              )}
              <p
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: tier.labelColor,
                }}
              >
                {tier.label}
              </p>
              <div style={{ marginTop: 8 }}>
                {tier.companies.map((name) => (
                  <p
                    key={name}
                    style={{
                      fontSize: 15,
                      fontWeight: 500,
                      color: tier.strike ? 'var(--color-text-secondary)' : 'var(--color-text-primary)',
                      textDecoration: tier.strike ? 'line-through' : 'none',
                      lineHeight: 2,
                    }}
                  >
                    {name}
                  </p>
                ))}
              </div>
              {tier.note && (
                <p
                  style={{
                    fontSize: 13,
                    fontStyle: 'italic',
                    color: 'var(--color-text-secondary)',
                    marginTop: 12,
                    lineHeight: 1.6,
                  }}
                >
                  {tier.note}
                </p>
              )}
            </div>
          ))}
        </motion.div>

        {/* Right — stat */}
        <motion.div {...fadeUp(0.2)}>
          <p
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
            }}
          >
            300–500<br />people.
          </p>
          <p
            style={{
              fontSize: 17,
              color: 'var(--color-text-secondary)',
              marginTop: 16,
              lineHeight: 1.6,
            }}
          >
            Genuine APAC FDE archetypes. This is a precision
            identification problem — not a volume problem.
          </p>
        </motion.div>
      </div>
    </Section>
  )
}
