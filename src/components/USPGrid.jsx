import { Wheat, Ban, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

const USPs = [
  {
    title: 'Whole Wheat Goodness',
    description: '100% whole wheat, ensuring a healthier snack for the entire family.',
    icon: Wheat,
  },
  {
    title: 'No Maida / No Potato',
    description: 'Zero refined flour and zero potato. Pure goodness in every bite.',
    icon: Ban,
  },
  {
    title: 'Jain Friendly',
    description: 'Carefully prepared to be Jain-friendly and accessible to all.',
    icon: Leaf,
  },
];

export default function USPGrid() {
  return (
    <section style={{ padding: '4rem 0', backgroundColor: 'var(--brand-cream)' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2rem',
        }}>
          {USPs.map((usp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
                border: '1px solid rgba(255,253,245,0.5)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                transition: 'transform 0.3s',
                cursor: 'default',
              }}
              whileHover={{ scale: 1.05 }}
            >
              <div style={{
                marginBottom: '1rem',
                padding: '0.75rem',
                backgroundColor: 'rgba(76,175,80,0.1)',
                borderRadius: '9999px',
              }}>
                <usp.icon size={32} style={{ color: 'var(--brand-green)' }} />
              </div>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--brand-red)',
                marginBottom: '0.5rem',
              }}>
                {usp.title}
              </h3>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {usp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
