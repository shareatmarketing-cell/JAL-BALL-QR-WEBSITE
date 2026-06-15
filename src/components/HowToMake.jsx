import './HowToMake.css';

const steps = [
  {
    num: "01",
    title: "Fry the Puri Pellets",
    desc: "Heat oil in a deep pan. Gently slide in the pellets — they'll puff up golden and crispy in seconds.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 36h32M12 36V20M36 36V20" />
        <ellipse cx="24" cy="20" rx="14" ry="5" />
        <path d="M24 10 C20 14 24 18 24 15 C24 18 28 14 24 10Z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Fill with Stuffing",
    desc: "Make a small hole on top of each puri. Fill with boiled potato, chickpeas, or your favourite stuffing.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="24" cy="28" r="14" />
        <path d="M17 20 C17 14 31 14 31 20" />
        <path d="M20 24 h8 M24 20 v8" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Prepare Mint Water",
    desc: "Mix 1 tsp of Mint Paste with 1 litre of chilled water. Add black salt and roasted cumin to taste.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 40h16V22l-8-14-8 14v18z" />
        <path d="M20 30 h8" />
        <path d="M18 36 h12" />
        <path d="M24 22 v4" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Top with Mittha Paste",
    desc: "Drizzle a generous spoonful of the sweet-tangy Mittha Paste over each filled puri for that perfect balance.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 20 C14 20 12 34 24 36 C36 34 34 20 34 20" />
        <path d="M24 12 C24 16 28 16 28 20" />
        <circle cx="24" cy="20" r="3" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Serve & Enjoy!",
    desc: "Dip the filled puri into the chilled mint water and pop the whole thing in your mouth. Street magic at home!",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M24 6 C12 6 8 16 8 20 C8 30 16 38 24 42 C32 38 40 30 40 20 C40 16 36 6 24 6Z" />
        <path d="M18 22 l4 4 8-8" />
      </svg>
    ),
  },
];

export default function HowToMake() {
  return (
    <section id="how-to-make" className="how-to-make" aria-labelledby="how-to-make-title">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-eyebrow">Step by Step</span>
          <h2 id="how-to-make-title" className="section-title">How to Make It</h2>
          <p className="section-subtitle">
            From packet to plate in under 15 minutes. Follow these simple steps for perfect Pani Puri every time.
          </p>
        </div>

        <ol className="how-to-make__steps" aria-label="Preparation steps">
          {steps.map((step, i) => (
            <li
              key={i}
              className="how-to-make__step"
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <div className="how-to-make__step-left">
                <div className="how-to-make__step-num" aria-hidden="true">{step.num}</div>
                {i < steps.length - 1 && (
                  <div className="how-to-make__connector" aria-hidden="true" />
                )}
              </div>
              <div className="how-to-make__step-card">
                <div className="how-to-make__step-icon" aria-hidden="true">{step.icon}</div>
                <div className="how-to-make__step-content">
                  <h3 className="how-to-make__step-title">{step.title}</h3>
                  <p className="how-to-make__step-desc">{step.desc}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
