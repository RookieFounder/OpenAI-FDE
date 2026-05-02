import { motion } from 'framer-motion'

export default function Section({ sectionNumber, title, children, dark = false }) {
  const tokens = dark
    ? {
        bg: 'var(--color-bg-inverse)',
        textPrimary: '#ffffff',
        textSecondary: '#8c8c8c',
        border: 'rgba(255, 255, 255, 0.1)',
      }
    : {
        bg: 'var(--color-bg)',
        textPrimary: 'var(--color-text-primary)',
        textSecondary: 'var(--color-text-secondary)',
        border: 'var(--color-border)',
      }

  return (
    <section style={{ background: tokens.bg }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-80px' }}
        style={{
          maxWidth: 'var(--max-width)',
          marginInline: 'auto',
          paddingInline: 'var(--gutter)',
          paddingBlock: 'var(--section-padding)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: tokens.textSecondary,
          }}
        >
          {String(sectionNumber).padStart(2, '0')}
        </p>

        <h2
          style={{
            fontSize: 36,
            fontWeight: 400,
            lineHeight: 'var(--leading-tight)',
            letterSpacing: '-0.01em',
            color: tokens.textPrimary,
            marginTop: 16,
          }}
        >
          {title}
        </h2>

        <hr
          style={{
            border: 'none',
            borderTop: `1px solid ${tokens.border}`,
            marginTop: 24,
            marginBottom: 56,
          }}
        />

        <div style={{ color: tokens.textPrimary }}>{children}</div>
      </motion.div>
    </section>
  )
}
