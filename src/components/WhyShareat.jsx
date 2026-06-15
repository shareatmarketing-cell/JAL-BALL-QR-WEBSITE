import './WhyShareat.css';

const benefits = [
  {
    title: "Preserved Natural Oils",
    desc: "Our concentrated paste locks in the essential oils of mint and coriander so you get the full aroma and flavour — just like freshly ground.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2c0 6-8 6-8 12a8 8 0 0 0 16 0c0-6-8-6-8-12z" />
        <path d="M12 10v4" />
        <path d="M10 14h4" />
      </svg>
    ),
  },
  {
    title: "Traditional Recipe",
    desc: "Crafted using a time-tested recipe passed down generations. Authentic street-vendor taste, now sealed fresh in every pack.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "Multilingual Certified",
    desc: "Product information available in multiple languages. FSSAI certified and manufactured under strict quality guidelines.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: "Hygienically Packed",
    desc: "Manufactured in a state-of-the-art facility. Each component is sealed separately to preserve freshness from factory to your kitchen.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
  },
];

const ProductIllustration = () => (
  <svg viewBox="0 0 380 460" fill="none" xmlns="http://www.w3.org/2000/svg" className="why-shareat__illustration" aria-label="Jal Balls product display" role="img">
    <defs>
      <linearGradient id="bgGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1d7a34" />
        <stop offset="100%" stopColor="#0f3d18" />
      </linearGradient>
      <radialGradient id="glowGrad" cx="50%" cy="40%" r="50%">
        <stop offset="0%" stopColor="rgba(245,197,24,0.25)" />
        <stop offset="100%" stopColor="transparent" />
      </radialGradient>
    </defs>

    {/* Background glow */}
    <ellipse cx="190" cy="220" rx="170" ry="190" fill="url(#glowGrad)" />

    {/* Box */}
    <rect x="60" y="60" width="220" height="300" rx="12" fill="url(#bgGrad2)" />
    <polygon points="280,60 330,30 330,320 280,360" fill="#0a2e12" opacity="0.7" />
    <polygon points="60,60 330,30 280,60" fill="#2d8a42" opacity="0.5" />

    {/* Red stripe */}
    <rect x="60" y="60" width="220" height="55" rx="0" fill="#cc1f1f" />
    <rect x="60" y="60" width="220" height="55" rx="12" fill="#cc1f1f" />
    <rect x="60" y="95" width="220" height="20" fill="#cc1f1f" />

    {/* Text */}
    <text x="170" y="97" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="800" fontSize="24" fill="white">Shareat®</text>
    <text x="170" y="130" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="18" fill="#f5c518">JAL BALLS</text>
    <text x="170" y="150" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="400" fontSize="8.5" fill="rgba(255,255,255,0.8)" letterSpacing="2">PANI PURI KIT</text>

    {/* Puri circles */}
    <circle cx="120" cy="255" r="38" fill="rgba(245,197,24,0.15)" stroke="#f5c518" strokeWidth="1.5" />
    <circle cx="120" cy="255" r="28" fill="rgba(245,197,24,0.2)" />
    <circle cx="170" cy="235" r="44" fill="rgba(245,197,24,0.18)" stroke="#f5c518" strokeWidth="1.5" />
    <circle cx="170" cy="235" r="34" fill="rgba(245,197,24,0.22)" />
    <circle cx="230" cy="258" r="36" fill="rgba(245,197,24,0.14)" stroke="#f5c518" strokeWidth="1.5" />
    <circle cx="230" cy="258" r="27" fill="rgba(245,197,24,0.17)" />

    {/* Shine */}
    <ellipse cx="98" cy="85" rx="18" ry="10" fill="rgba(255,255,255,0.08)" transform="rotate(-20 98 85)" />

    {/* Badge */}
    <rect x="80" y="330" width="100" height="26" rx="13" fill="#f5c518" />
    <text x="130" y="347" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="10" fill="#124d20">50 Pcs · 215g</text>

    {/* FSSAI badge */}
    <circle cx="240" cy="340" r="22" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
    <text x="240" y="337" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="600" fontSize="7" fill="white">FSSAI</text>
    <text x="240" y="348" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="400" fontSize="6.5" fill="rgba(255,255,255,0.7)">Certified</text>

    {/* Floating ingredient dots */}
    <circle cx="30" cy="160" r="20" fill="rgba(26,107,46,0.12)" />
    <circle cx="340" cy="200" r="14" fill="rgba(245,197,24,0.15)" />
    <circle cx="30" cy="320" r="12" fill="rgba(245,197,24,0.12)" />
    <circle cx="350" cy="330" r="18" fill="rgba(26,107,46,0.1)" />

    {/* Bottom shadow */}
    <ellipse cx="190" cy="420" rx="120" ry="20" fill="rgba(0,0,0,0.15)" />
  </svg>
);

export default function WhyShareat() {
  return (
    <section id="why-shareat" className="why-shareat" aria-labelledby="why-shareat-title">
      <div className="container">
        <div className="why-shareat__inner">
          <div className="why-shareat__visual" data-aos="fade-right">
            <div className="why-shareat__img-wrap">
              <ProductIllustration />
            </div>
            <div className="why-shareat__badge-wrap" aria-hidden="true">
              <div className="why-shareat__badge">
                <span className="why-shareat__badge-num">50</span>
                <span className="why-shareat__badge-label">Pcs per<br />Pack</span>
              </div>
              <div className="why-shareat__badge why-shareat__badge--gold">
                <span className="why-shareat__badge-num">215</span>
                <span className="why-shareat__badge-label">Net<br />grams</span>
              </div>
            </div>
          </div>

          <div className="why-shareat__content" data-aos="fade-left">
            <span className="section-eyebrow">Why Choose Us</span>
            <h2 id="why-shareat-title" className="section-title">Why Shareat<span style={{ color: 'var(--red-accent)' }}>®</span>?</h2>
            <p className="section-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
              We don't just sell a snack kit — we deliver the complete street-food experience, hygienically sealed and ready for your kitchen.
            </p>

            <ul className="why-shareat__benefits" role="list">
              {benefits.map((b, i) => (
                <li key={i} className="why-shareat__benefit" data-aos="fade-up" data-aos-delay={i * 80}>
                  <div className="why-shareat__benefit-icon" aria-hidden="true">{b.icon}</div>
                  <div>
                    <h3 className="why-shareat__benefit-title">{b.title}</h3>
                    <p className="why-shareat__benefit-desc">{b.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
