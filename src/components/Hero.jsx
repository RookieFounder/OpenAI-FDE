import { motion } from 'framer-motion'

const fade = (y, delay, duration) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0, transition: { duration, delay, ease: 'easeOut' } },
})

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingInline: 'var(--gutter)',
      }}
    >
      <div style={{ maxWidth: 800, width: '100%', marginInline: 'auto' }}>

        <motion.p
          {...fade(10, 0, 0.6)}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 400,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: 'var(--color-text-secondary)',
            marginBottom: 'var(--space-8)',
          }}
        >
          Recruiter Application · Forward Deployed Engineering · Singapore
        </motion.p>

        <motion.h1
          {...fade(20, 0.15, 0.8)}
          style={{
            fontSize: 72,
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--color-text-primary)',
          }}
        >
          Your first FDE hire<br />
          in Singapore will potentially fail.
        </motion.h1>

        <motion.p
          {...fade(20, 0.3, 0.8)}
          style={{
            fontSize: 20,
            fontWeight: 400,
            lineHeight: 'var(--leading-snug)',
            color: 'var(--color-text-secondary)',
            marginTop: 32,
            maxWidth: 560,
          }}
        >
          A talent brief written before the first screening call.
          This is how I approach hiring.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1, transition: { duration: 0.8, delay: 0.5, ease: 'easeOut' } }}
          style={{
            height: 1,
            background: 'var(--color-border)',
            marginTop: 48,
            transformOrigin: 'left',
          }}
        />

      </div>
    </section>
  )
}
