import './FeaturesStrip.css';

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2a9 9 0 0 0-9 9c0 4.97 9 13 9 13s9-8.03 9-13a9 9 0 0 0-9-9z" />
        <circle cx="12" cy="11" r="3" />
      </svg>
    ),
    label: "No Maida",
    sub: "Wheat-free pellets",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    label: "Home-made Taste",
    sub: "Street-style flavour",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    label: "Hygienically Made",
    sub: "Certified clean process",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2c0 6-8 6-8 12a8 8 0 0 0 16 0c0-6-8-6-8-12z" />
        <path d="M12 10v6" />
      </svg>
    ),
    label: "Natural Flavours",
    sub: "Concentrated essential oils",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    label: "3-in-1 Kit",
    sub: "Everything included",
  },
];

export default function FeaturesStrip() {
  return (
    <section className="features-strip" aria-label="Product features">
      <div className="container">
        <ul className="features-strip__list" role="list">
          {features.map((f, i) => (
            <li key={i} className="features-strip__item" data-aos="fade-up" data-aos-delay={i * 80}>
              <div className="features-strip__icon" aria-hidden="true">{f.icon}</div>
              <div className="features-strip__text">
                <span className="features-strip__label">{f.label}</span>
                <span className="features-strip__sub">{f.sub}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
