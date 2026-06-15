import './WhatsInside.css';

const items = [
  {
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="40" cy="40" r="38" fill="rgba(245,197,24,0.12)" stroke="#f5c518" strokeWidth="1.5" />
        <circle cx="40" cy="40" r="28" fill="rgba(245,197,24,0.18)" />
        <circle cx="40" cy="40" r="18" fill="rgba(245,197,24,0.3)" />
        <ellipse cx="40" cy="40" rx="12" ry="9" fill="rgba(245,197,24,0.5)" />
        <ellipse cx="40" cy="40" rx="7" ry="5" fill="#f5c518" opacity="0.7" />
      </svg>
    ),
    title: "Puri Pellets",
    subtitle: "Ready to Fry",
    description: "Premium semolina pellets that puff up perfectly when fried. No Maida — made from wholesome ingredients for a crispy, hollow shell every time.",
    color: "yellow",
    tag: "50 Pieces",
  },
  {
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="40" cy="40" r="38" fill="rgba(26,107,46,0.08)" stroke="#1a6b2e" strokeWidth="1.5" />
        <path d="M40 22 C32 28 22 34 26 46 C30 54 50 54 54 46 C58 34 48 28 40 22Z" fill="rgba(26,107,46,0.25)" />
        <path d="M40 28 C34 33 28 37 31 46 C34 52 46 52 49 46 C52 37 46 33 40 28Z" fill="rgba(26,107,46,0.4)" />
        <circle cx="40" cy="45" r="7" fill="#1a6b2e" opacity="0.6" />
        <path d="M36 36 Q40 30 44 36" stroke="#2d8a42" strokeWidth="1.5" fill="none" />
      </svg>
    ),
    title: "Mint Paste",
    subtitle: "Mint · Coriander · Chilli",
    description: "Concentrated blend of fresh mint, coriander, and green chilli. Just mix 1 tsp per litre of chilled water for the authentic tangy Pani Puri water.",
    color: "green",
    tag: "Concentrated",
  },
  {
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="40" cy="40" r="38" fill="rgba(139,69,19,0.08)" stroke="#8b4513" strokeWidth="1.5" />
        <path d="M25 45 Q28 30 40 26 Q52 30 55 45 Q52 58 40 60 Q28 58 25 45Z" fill="rgba(139,69,19,0.2)" />
        <path d="M29 45 Q31 34 40 31 Q49 34 51 45 Q49 54 40 56 Q31 54 29 45Z" fill="rgba(139,69,19,0.35)" />
        <ellipse cx="40" cy="45" rx="9" ry="7" fill="#8b4513" opacity="0.5" />
        <circle cx="35" cy="32" r="3" fill="rgba(139,69,19,0.4)" />
        <circle cx="45" cy="30" r="2.5" fill="rgba(139,69,19,0.35)" />
      </svg>
    ),
    title: "Mittha Paste",
    subtitle: "Dates · Tamarind",
    description: "Rich sweet-tangy paste made from dates and tamarind. The perfect contrast to the spicy mint water — drizzle generously for that street-style finish.",
    color: "brown",
    tag: "Sweet & Tangy",
  },
];

export default function WhatsInside() {
  return (
    <section id="whats-inside" className="whats-inside" aria-labelledby="whats-inside-title">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-eyebrow">The Complete Kit</span>
          <h2 id="whats-inside-title" className="section-title">What's Inside the Box?</h2>
          <p className="section-subtitle">
            Every pack includes all 3 components — nothing extra to buy,
            everything you need for authentic Pani Puri at home.
          </p>
        </div>

        <ul className="whats-inside__grid" role="list">
          {items.map((item, i) => (
            <li
              key={i}
              className={`whats-inside__card whats-inside__card--${item.color}`}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="whats-inside__card-icon">{item.icon}</div>
              <div className="whats-inside__card-tag">{item.tag}</div>
              <h3 className="whats-inside__card-title">{item.title}</h3>
              <p className="whats-inside__card-subtitle">{item.subtitle}</p>
              <p className="whats-inside__card-desc">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
