import { motion } from 'framer-motion'

export default function Section({ id, sectionNumber, title, subtitle, children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-60px' }}
      className="card-padding"
      style={{
        background: '#ffffff',
        borderRadius: 'var(--radius-card)',
        padding: 56,
        maxWidth: 'var(--max-width)',
        margin: '0 auto 40px auto',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <p
        style={{
          fontFamily: 'monospace',
          fontSize: 11,
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          color: 'var(--color-text-secondary)',
          marginBottom: 10,
        }}
      >
        {String(sectionNumber).padStart(2, '0')}
      </p>

      <h2
        style={{
          fontSize: 34,
          fontWeight: 700,
          color: 'var(--color-text-primary)',
          letterSpacing: '-0.02em',
          lineHeight: 'var(--leading-tight)',
        }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          style={{
            fontSize: 17,
            fontWeight: 400,
            color: 'var(--color-text-secondary)',
            marginTop: 8,
            lineHeight: 'var(--leading-snug)',
          }}
        >
          {subtitle}
        </p>
      )}

      <hr style={{ border: 'none', borderTop: '1px solid var(--color-divider)', margin: '32px 0' }} />

      {children}
    </motion.section>
  )
}
