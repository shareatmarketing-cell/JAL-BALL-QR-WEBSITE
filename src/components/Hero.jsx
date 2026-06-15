import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section style={{
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: 'var(--brand-cream)',
      padding: '4rem 0',
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '3rem',
        }} className="hero-inner">

          {/* Left Column (Text) */}
          <div style={{ flex: 1, textAlign: 'center' }} className="hero-text-col">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: 'clamp(2.5rem, 7vw, 4.5rem)',
                fontWeight: 800,
                color: 'var(--brand-red)',
                lineHeight: 1.1,
                marginBottom: '1.5rem',
              }}
              className="hero__headline"
            >
              The Ultimate <br />
              <span style={{ color: 'var(--brand-red)' }}>Jal Balls Pani Puri Kit</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                color: 'var(--gray-700)',
                marginBottom: '2.5rem',
                maxWidth: '36rem',
                margin: '0 auto 2.5rem',
              }}
            >
              Hygienically Made Pani Puri Kit with Concentrated Mint &amp; Mittha Paste. No Maida · Home-made Taste · FSSAI Certified.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <button style={{
                padding: '1rem 2rem',
                backgroundColor: 'var(--brand-yellow)',
                color: 'var(--brand-red)',
                fontWeight: 700,
                fontSize: '1.1rem',
                borderRadius: '9999px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                border: 'none',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
                onMouseEnter={e => { e.target.style.transform = 'translateY(-3px)'; e.target.style.boxShadow = '0 18px 40px rgba(0,0,0,0.2)'; }}
                onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)'; }}
              >
                Order Your 50 Pcs Pack Now
              </button>
            </motion.div>
          </div>

          {/* Right Column (Visual) */}
          <div style={{
            flex: 1,
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ position: 'relative', zIndex: 10 }}
            >
              <img
                src="/jalballs.png"
                alt="Shareat Jal Balls 50 Pcs Pani Puri Kit"
                style={{
                  width: '100%',
                  maxWidth: '28rem',
                  height: 'auto',
                  objectFit: 'cover',
                  borderRadius: '1rem',
                  boxShadow: '0 25px 60px rgba(0,0,0,0.2)',
                }}
              />

              {/* Floating Badge */}
              <motion.div
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: '-1.5rem',
                  right: '-1.5rem',
                  backgroundColor: 'var(--brand-red)',
                  color: 'var(--brand-yellow)',
                  fontWeight: 700,
                  padding: '0.75rem 1.5rem',
                  borderRadius: '9999px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                  whiteSpace: 'nowrap',
                  transform: 'rotate(12deg)',
                  zIndex: 20,
                  fontSize: '0.95rem',
                }}
              >
                ✨ 50 Pcs Pack
              </motion.div>
            </motion.div>

            {/* Decorative Background Circle */}
            <div style={{
              position: 'absolute',
              zIndex: -1,
              width: '18rem',
              height: '18rem',
              backgroundColor: 'var(--brand-yellow)',
              opacity: 0.2,
              borderRadius: '9999px',
              filter: 'blur(3rem)',
            }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .hero-inner { flex-direction: row !important; }
          .hero-text-col { text-align: left !important; }
          .hero-text-col p { margin: 0 0 2.5rem 0 !important; }
        }
      `}</style>
    </section>
  );
}
