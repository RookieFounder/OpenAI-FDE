import { motion } from 'framer-motion'
import Section from './Section'

const cards = [
  {
    number: '1',
    title: 'Wrong talent pool',
    body: 'FAANG is not the wrong source — it is the wrong filter. A Meta deployment engineer who shipped customer-facing integrations is a strong FDE candidate. A Meta L5 who spent four years on News Feed ranking is not. The title is the same. The screening question that separates them takes 10 minutes to ask.',
  },
  {
    number: '2',
    title: 'Wrong assessment',
    body: 'FDE requires ambiguity tolerance, stakeholder navigation, and engineering credibility tested simultaneously. Standard technical screens are optimised for product engineers. They eliminate exactly the right candidates.',
  },
  {
    number: '3',
    title: 'Wrong pitch',
    body: 'Calling this role sales engineering kills the offer with top candidates. The pitch is: you will write the APAC enterprise AI deployment playbook. There is no playbook yet. That only lands if internal positioning is clean before the pipeline opens.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, scale: 0.97 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Diagnosis() {
  return (
    <Section
      id="overview"
      sectionNumber="01"
      title="Why the default hire fails"
      subtitle="Three mistakes that kill this search before it starts"
    >
      <motion.div
        className="grid-3"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 20,
        }}
      >
        {cards.map((card) => (
          <motion.div
            key={card.number}
            variants={item}
            style={{
              background: 'var(--color-card-inner)',
              borderRadius: 'var(--radius-inner)',
              padding: 32,
            }}
          >
            <p style={{ fontSize: 44, fontWeight: 700, color: '#dce8f0', lineHeight: 1 }}>
              {card.number}
            </p>
            <p style={{ fontSize: 17, fontWeight: 600, color: 'var(--color-text-primary)', marginTop: 16 }}>
              {card.title}
            </p>
            <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.75, marginTop: 10 }}>
              {card.body}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
