import { motion } from 'framer-motion'
import Section from './Section'

const steps = [
  {
    number: '01',
    title: 'Define the signal before sourcing',
    body: 'Write the evaluation rubric before opening LinkedIn. FDE needs a case that tests ambiguity tolerance, client communication, and technical judgment in one exercise. Standard screens eliminate the right people.',
  },
  {
    number: '02',
    title: 'Source in the right three places',
    body: 'Thoughtworks Singapore alumni. GovTech alumni who left in the last 18 months. Series A/B APAC startup engineers with enterprise deployment titles. These three pools have almost zero overlap with where every other AI company is sourcing right now.',
  },
  {
    number: '03',
    title: 'Address travel on first contact',
    body: "50% travel is a dealbreaker for candidates with families if raised late. Lead with it, frame it as embedded deployment — not frequent flyer work. Filter early and save everyone's time.",
  },
  {
    number: '04',
    title: 'Sell the track, not the role',
    body: 'The pitch is not join our FDE team. The pitch is: you will define what enterprise AI deployment looks like in APAC. There is no playbook. You write it. This only lands if internal positioning is clean — FDE must be respected as a technical leadership track before the pipeline opens.',
  },
  {
    number: '05',
    title: 'Close on mission, not comp alone',
    body: 'Equity math matters. But the candidates who thrive here are motivated by proximity to the most consequential AI deployment work in the region. Surface that in every conversation from the first outreach.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function Step({ number, title, body }) {
  return (
    <motion.div variants={item}>
      <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)' }} />
      <div
        className="approach-row"
        style={{
          display: 'grid',
          gridTemplateColumns: '15% 85%',
          paddingBlock: 40,
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            color: 'var(--color-text-secondary)',
            paddingTop: 3,
          }}
        >
          {number}
        </p>
        <div>
          <p style={{ fontSize: 18, fontWeight: 500, color: 'var(--color-text-primary)', lineHeight: 'var(--leading-tight)' }}>
            {title}
          </p>
          <p style={{ fontSize: 15, fontWeight: 400, lineHeight: 1.7, color: 'var(--color-text-secondary)', marginTop: 10 }}>
            {body}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function HiringApproach() {
  return (
    <Section sectionNumber="04" title="How I would run this search">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        {steps.map((s) => (
          <Step key={s.number} {...s} />
        ))}
        <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)' }} />
      </motion.div>
    </Section>
  )
}
