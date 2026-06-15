import './Testimonials.css';

const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai, Maharashtra",
    rating: 5,
    text: "Exactly like the Pani Puri I used to have at my favourite stall! The mint paste is so concentrated — I only needed a tiny bit. My kids loved it and kept asking for more. Highly recommended!",
    date: "2 weeks ago",
    avatar: "PS",
    avatarColor: "#1a6b2e",
  },
  {
    name: "Rahul Mehta",
    location: "Ahmedabad, Gujarat",
    rating: 5,
    text: "I was sceptical at first, but Shareat Jal Balls blew me away. The Mittha paste has the perfect sweet-tangy balance. The puris puff up beautifully — no mess, no hassle. Perfect for parties!",
    date: "1 month ago",
    avatar: "RM",
    avatarColor: "#cc1f1f",
  },
  {
    name: "Kavita Nair",
    location: "Bengaluru, Karnataka",
    rating: 5,
    text: "As someone who misses Mumbai street food, this kit is a blessing. The flavours are authentic, the process is easy, and everything comes sealed and hygienic. Will keep buying!",
    date: "3 weeks ago",
    avatar: "KN",
    avatarColor: "#f5c518",
  },
  {
    name: "Arjun Patel",
    location: "Surat, Gujarat",
    rating: 4,
    text: "Great product overall. The pellets fry perfectly and the mint paste smells amazing. Would love a slightly larger pack option for bigger families. Otherwise, 10/10 for taste and convenience!",
    date: "5 days ago",
    avatar: "AP",
    avatarColor: "#1a6b2e",
  },
];

const Stars = ({ count }) => (
  <div className="testimonials__stars" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        viewBox="0 0 24 24"
        className={`testimonials__star ${i < count ? 'testimonials__star--filled' : ''}`}
        aria-hidden="true"
        fill={i < count ? '#f5c518' : 'none'}
        stroke={i < count ? '#f5c518' : '#ddd'}
        strokeWidth="1.5"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-eyebrow">Happy Customers</span>
          <h2 id="testimonials-title" className="section-title">What People Are Saying</h2>
          <p className="section-subtitle">
            Join thousands of happy families who've brought the street food experience home with Shareat® Jal Balls.
          </p>
        </div>

        <div className="testimonials__summary" data-aos="fade-up" data-aos-delay="50" aria-label="Overall rating">
          <div className="testimonials__avg-score">4.8</div>
          <div>
            <Stars count={5} />
            <p className="testimonials__avg-label">Based on 1,200+ verified reviews</p>
          </div>
        </div>

        <ul className="testimonials__grid" role="list">
          {reviews.map((r, i) => (
            <li
              key={i}
              className="testimonials__card"
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <Stars count={r.rating} />
              <blockquote className="testimonials__quote">
                <p>"{r.text}"</p>
              </blockquote>
              <div className="testimonials__reviewer">
                <div
                  className="testimonials__avatar"
                  style={{ background: r.avatarColor }}
                  aria-hidden="true"
                >
                  {r.avatar}
                </div>
                <div className="testimonials__reviewer-info">
                  <span className="testimonials__reviewer-name">{r.name}</span>
                  <span className="testimonials__reviewer-loc">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                    {r.location}
                  </span>
                </div>
                <span className="testimonials__date">{r.date}</span>
              </div>
              <div className="testimonials__verified" aria-label="Verified purchase">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                Verified Purchase
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
