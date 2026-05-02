import { motion } from 'framer-motion'
import Section from './Section'

const tiers = [
  {
    label: 'Tier One · Direct archetypes',
    body: 'Thoughtworks Singapore, Palantir Singapore, GovTech alumni',
    strike: false,
  },
  {
    label: 'Tier Two · High-conversion adjacents',
    body: 'Grab / Sea Group, Stripe / Twilio APAC, Regional AI startups (Series A/B, enterprise-facing), Singtel / Large Telcos · System Integrators (selective)',
    note: 'SI candidates require careful screening — delivery discipline is high, but customer ownership mindset varies significantly.',
    strike: false,
  },
  {
    label: 'Tier Three · Common mistake',
    body: 'FAANG L5/L6 APAC, Cloud vendor pre-sales SEs',
    strike: true,
  },
]

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
  viewport: { once: true, margin: '-80px' },
})

export default function TalentMap() {
  return (
    <Section sectionNumber="02" title="Where the real pool lives in APAC">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 3fr',
          gap: 'var(--gutter)',
          alignItems: 'start',
        }}
        className="talent-map-grid"
      >
        {/* Left — tier list */}
        <motion.div {...fadeUp(0)}>
          {tiers.map((tier, i) => (
            <div key={tier.label}>
              {i > 0 && (
                <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', marginBlock: 28 }} />
              )}
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: 'var(--color-text-secondary)',
                  marginBottom: 12,
                }}
              >
                {tier.label}
              </p>
              <p
                style={{
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: 1.7,
                  color: tier.strike ? 'var(--color-text-secondary)' : 'var(--color-text-primary)',
                  textDecoration: tier.strike ? 'line-through' : 'none',
                }}
              >
                {tier.body}
              </p>
              {tier.note && (
                <p
                  style={{
                    fontSize: 13,
                    fontStyle: 'italic',
                    lineHeight: 1.7,
                    color: 'var(--color-text-secondary)',
                    marginTop: 10,
                  }}
                >
                  {tier.note}
                </p>
              )}
            </div>
          ))}
        </motion.div>

        {/* Right — typographic statement */}
        <motion.div {...fadeUp(0.2)} style={{ paddingLeft: 'var(--gutter)' }}>
          <p
            style={{
              fontSize: 48,
              fontWeight: 200,
              lineHeight: 1.3,
              letterSpacing: '-0.02em',
              color: 'var(--color-text-primary)',
            }}
          >
            300 – 500<br />
            people in APAC<br />
            genuinely fit<br />
            this profile.
          </p>

          <p
            style={{
              fontSize: 14,
              fontWeight: 400,
              lineHeight: 1.6,
              color: 'var(--color-text-secondary)',
              marginTop: 24,
            }}
          >
            This is a precision identification problem.<br />
            Not a volume problem.
          </p>
        </motion.div>
      </div>
    </Section>
  )
}
