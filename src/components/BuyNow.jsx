import { motion } from 'framer-motion';
import './BuyNow.css';

const platforms = [
  {
    name: "Amazon",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#FF9900" />
        <text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="11" fill="white">amazon</text>
        <path d="M12 34 Q24 40 36 34" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M34 31 l4 3-2 1" fill="white" />
      </svg>
    ),
  },
  {
    name: "Flipkart",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#2874F0" />
        <text x="24" y="31" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="9.5" fill="white">flipkart</text>
        <path d="M20 14 L28 14 L28 20 L24 24 L28 28 L20 28" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Local Stores",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#1a6b2e" />
        <path d="M10 20h28v18H10z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 20 L12 12 H36 L40 20" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="20" y="28" width="8" height="10" rx="1" stroke="white" strokeWidth="1.5" />
        <path d="M14 26 h6 v6 h-6 z" stroke="white" strokeWidth="1.3" />
        <path d="M28 26 h6 v6 h-6 z" stroke="white" strokeWidth="1.3" />
      </svg>
    ),
  },
];

export default function BuyNow() {
  return (
    <section id="buy-now" className="buy-now" aria-labelledby="buy-now-title">
      <div className="buy-now__bg-glow" aria-hidden="true" />

      <div className="container buy-now__inner">
        <motion.div
          className="buy-now__product"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="buy-now__product-visual" aria-hidden="true">
            <svg viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="ctaBoxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1d7a34" />
                  <stop offset="100%" stopColor="#0f3d18" />
                </linearGradient>
              </defs>
              <rect x="20" y="20" width="200" height="260" rx="16" fill="url(#ctaBoxGrad)" />
              <polygon points="220,20 250,5 250,265 220,280" fill="#0a2e12" opacity="0.6" />
              <polygon points="20,20 250,5 220,20" fill="#2d8a42" opacity="0.4" />
              <rect x="20" y="20" width="200" height="50" rx="8" fill="#cc1f1f" />
              <rect x="20" y="50" width="200" height="20" fill="#cc1f1f" />
              <text x="120" y="57" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="800" fontSize="20" fill="white">Shareat®</text>
              <text x="120" y="88" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="16" fill="#f5c518">JAL BALLS</text>
              <text x="120" y="108" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="400" fontSize="7.5" fill="rgba(255,255,255,0.75)" letterSpacing="1.5">PANI PURI KIT</text>
              <circle cx="85" cy="195" r="32" fill="rgba(245,197,24,0.18)" stroke="#f5c518" strokeWidth="1.2" />
              <circle cx="130" cy="180" r="38" fill="rgba(245,197,24,0.22)" stroke="#f5c518" strokeWidth="1.2" />
              <circle cx="175" cy="198" r="30" fill="rgba(245,197,24,0.16)" stroke="#f5c518" strokeWidth="1.2" />
              <rect x="35" y="260" width="85" height="22" rx="11" fill="#f5c518" />
              <text x="77" y="275" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="9" fill="#124d20">50 Pcs · 215g</text>
              <ellipse cx="130" cy="310" rx="100" ry="14" fill="rgba(0,0,0,0.2)" />
            </svg>
          </div>
        </motion.div>

        <motion.div
          className="buy-now__content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className="section-eyebrow" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
            Limited Stock Available
          </span>
          <h2 id="buy-now-title" className="buy-now__title">
            Ready to Taste the<br />
            <span className="buy-now__title-accent">Street?</span>
          </h2>
          <p className="buy-now__subtitle">
            Get your Shareat® Jal Balls kit delivered to your door.
            Authentic Pani Puri, anytime, anywhere.
          </p>

          <div className="buy-now__pricing">
            <div className="buy-now__price">
              <span className="buy-now__currency">₹</span>
              <span className="buy-now__amount">149</span>
              <span className="buy-now__per"> / pack</span>
            </div>
            <div className="buy-now__savings">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Free delivery above ₹299
            </div>
          </div>

          <a href="#" className="buy-now__cta" aria-label="Order Now for ₹149">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            Order Now — ₹149
          </a>

          <p className="buy-now__available">Available on:</p>
          <div className="buy-now__platforms" role="list" aria-label="Available platforms">
            {platforms.map((p, i) => (
              <div
                key={i}
                className="buy-now__platform"
                role="listitem"
                title={p.name}
              >
                <div className="buy-now__platform-icon" aria-label={p.name}>{p.icon}</div>
                <span className="buy-now__platform-name">{p.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
