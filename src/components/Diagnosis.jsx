import { motion } from 'framer-motion'
import Section from './Section'

const problems = [
  {
    number: '1',
    title: 'Wrong talent pool',
    body: "The instinct is to source from FAANG. APAC FAANG engineers are execution-focused, spec-driven, and have limited enterprise client exposure. They will struggle inside a customer's org from day one.",
  },
  {
    number: '2',
    title: 'Wrong assessment',
    body: 'A technical screen built for product engineers tests the wrong things. FDE requires ambiguity tolerance, stakeholder navigation, and engineering credibility simultaneously. LeetCode eliminates the right people.',
  },
  {
    number: '3',
    title: 'Wrong pitch',
    body: 'Positioning FDE as sales engineering kills the offer with top candidates. This role must be sold as a technical leadership track — the person who writes the APAC enterprise AI deployment playbook.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function ProblemBlock({ number, title, body }) {
  return (
    <motion.div variants={item}>
      <p
        style={{
          fontSize: 48,
          fontWeight: 200,
          lineHeight: 1,
          color: 'var(--color-text-secondary)',
          opacity: 0.4,
          marginBottom: 20,
        }}
      >
        {number}
      </p>

      <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)' }} />

      <p
        style={{
          fontSize: 18,
          fontWeight: 500,
          lineHeight: 'var(--leading-tight)',
          color: 'var(--color-text-primary)',
          marginTop: 24,
        }}
      >
        {title}
      </p>

      <p
        style={{
          fontSize: 15,
          fontWeight: 400,
          lineHeight: 1.7,
          color: 'var(--color-text-secondary)',
          marginTop: 12,
        }}
      >
        {body}
      </p>
    </motion.div>
  )
}

export default function Diagnosis() {
  return (
    <Section sectionNumber="01" title="Why the default hire fails">
      <motion.div
        className="grid-3"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 'var(--gutter)',
        }}
      >
        {problems.map((p) => (
          <ProblemBlock key={p.number} {...p} />
        ))}
      </motion.div>
    </Section>
  )
}
