import { motion } from 'framer-motion'
import Section from './Section'

const steps = [
  {
    number: '01',
    title: 'Define the signal before sourcing',
    body: 'Write the evaluation rubric before opening LinkedIn. FDE needs a case that tests ambiguity tolerance, client communication, and engineering judgment in one exercise. Standard screens eliminate the right people.',
  },
  {
    number: '02',
    title: 'Source in the right three places',
    body: 'Thoughtworks Singapore alumni. GovTech who left in the last 18 months. Series A/B APAC startup engineers with enterprise deployment titles. These three pools have almost zero overlap with where every other AI company is sourcing right now.',
  },
  {
    number: '03',
    title: 'Address travel on first contact',
    body: "50% travel is a dealbreaker for candidates with families if raised late. Lead with it. Frame it as embedded deployment — not frequent flyer work. Filter early and save everyone's time.",
  },
  {
    number: '04',
    title: 'Sell the track, not the role',
    body: 'The pitch is not join our FDE team. The pitch is: you will define what enterprise AI deployment looks like in APAC. No playbook exists yet. This only lands if FDE is positioned internally as a technical leadership track before the pipeline opens.',
  },
  {
    number: '05',
    title: 'Close on mission, not comp alone',
    body: 'Equity math matters. But the candidates who thrive here are motivated by proximity to the most consequential AI deployment work in the region. Surface that from the first outreach.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function HiringApproach() {
  return (
    <Section
      id="approach"
      sectionNumber="04"
      title="How I would run this search"
      subtitle="Five principles — not a checklist."
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        {steps.map((s) => (
          <motion.div key={s.number} variants={item}>
            <hr style={{ border: 'none', borderTop: '1px solid var(--color-divider)' }} />
            <div
              className="approach-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '12% 88%',
                paddingBlock: 32,
                alignItems: 'start',
              }}
            >
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-secondary)', paddingTop: 2 }}>
                {s.number}
              </p>
              <div>
                <p style={{ fontSize: 18, fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 'var(--leading-tight)' }}>
                  {s.title}
                </p>
                <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.75, marginTop: 10 }}>
                  {s.body}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
        <hr style={{ border: 'none', borderTop: '1px solid var(--color-divider)' }} />
      </motion.div>
    </Section>
  )
}
