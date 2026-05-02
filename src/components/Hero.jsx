import { motion } from 'framer-motion'

function Mockup({ style, initial, animate, src }) {
  return (
    <motion.div
      initial={initial}
      animate={animate}
      transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
      style={{ position: 'absolute', ...style }}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity, delay: style.animDelay ?? 0 }}
        style={{
          width: style.width,
          height: style.height,
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderRadius: 14,
          border: '1px solid rgba(255,255,255,0.3)',
          overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(0,0,0,0.25)',
        }}
      >
        {/* Browser chrome bar */}
        <div style={{
          height: 28,
          background: 'rgba(255,255,255,0.18)',
          display: 'flex',
          alignItems: 'center',
          paddingInline: 10,
          gap: 5,
          flexShrink: 0,
        }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,0.55)' }} />
          ))}
        </div>
        {/* Image */}
        <img
          src={src}
          alt=""
          style={{
            width: '100%',
            height: 'calc(100% - 28px)',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px var(--gutter) 60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating mockups */}
      <div className="hero-mockups">
        <Mockup
          src="/image1.jpg"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            left: '2%',
            top: '28%',
            width: 220,
            height: 150,
            transform: 'rotate(-7deg)',
            pointerEvents: 'none',
            zIndex: 0,
            animDelay: 0,
          }}
        />
        <Mockup
          src="/image2.jpeg"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            right: '2%',
            top: '35%',
            width: 260,
            height: 170,
            transform: 'rotate(5deg)',
            pointerEvents: 'none',
            zIndex: 0,
            animDelay: 0.8,
          }}
        />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* Badge */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }}
          style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            background: 'linear-gradient(135deg, #1a3a5c, #2d5a8e)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          }}
        >
          <span style={{ color: '#ffffff', fontSize: 18, fontWeight: 700 }}>FDE</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="hero-headline"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.1, ease: 'easeOut' } }}
          style={{
            fontSize: 68,
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            marginTop: 24,
            maxWidth: 720,
          }}
        >
          OpenAI's first few FDE hires in Singapore will potentially fail.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.25, ease: 'easeOut' } }}
          style={{
            fontSize: 20,
            fontWeight: 400,
            color: 'rgba(255,255,255,0.78)',
            marginTop: 18,
            maxWidth: 500,
            lineHeight: 1.55,
          }}
        >
          A precision talent brief written before the first screening call.
        </motion.p>

        {/* CTA */}
        <motion.a
          href="#overview"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.4, ease: 'easeOut' } }}
          className="hero-btn"
          style={{ marginTop: 36, display: 'inline-block' }}
        >
          Read the brief ↓
        </motion.a>

      </div>
    </section>
  )
}
