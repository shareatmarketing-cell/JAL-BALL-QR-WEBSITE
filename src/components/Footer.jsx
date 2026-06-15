import { useRouter, Link } from '../router';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Benefits', href: '#benefits' },
  { name: 'Our Story', href: '#story' },
  { name: 'Contact', href: '#contact' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { currentPath } = useRouter();

  const renderQuickLink = (link) => {
    const isHash = link.href.startsWith('#');
    const targetHref = isHash && currentPath !== '/mint' ? `/mint${link.href}` : link.href;

    if (isHash && currentPath === '/mint') {
      return (
        <a
          href={targetHref}
          style={{ color: 'var(--gray-600)', textDecoration: 'none', transition: 'color 0.2s' }}
          onMouseEnter={e => e.target.style.color = 'var(--brand-red)'}
          onMouseLeave={e => e.target.style.color = 'var(--gray-600)'}
        >
          {link.name}
        </a>
      );
    }

    return (
      <Link
        to={targetHref}
        style={{ color: 'var(--gray-600)', textDecoration: 'none', transition: 'color 0.2s' }}
        onMouseEnter={e => e.target.style.color = 'var(--brand-red)'}
        onMouseLeave={e => e.target.style.color = 'var(--gray-600)'}
      >
        {link.name}
      </Link>
    );
  };

  return (
    <footer style={{
      backgroundColor: 'var(--brand-cream)',
      borderTop: '1px solid rgba(255,215,0,0.2)',
      paddingTop: '4rem',
      paddingBottom: '2rem',
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand Section */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <Link to="/" style={{
              fontSize: '1.875rem',
              fontWeight: 700,
              color: 'var(--brand-red)',
              textDecoration: 'none',
              marginBottom: '1rem',
            }}>
              Shareat
            </Link>
            <p style={{ color: 'var(--gray-600)', maxWidth: '16rem', lineHeight: 1.7 }}>
              Redefining traditional snacks with a healthy, whole wheat twist. Pure goodness in every bite.
            </p>
          </div>

          {/* Quick Links Section */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--brand-red)', marginBottom: '1.5rem' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  {renderQuickLink(link)}
                </li>
              ))}
            </ul>
          </div>

          {/* Socials Section */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--brand-red)', marginBottom: '1.5rem' }}>
              Follow Us
            </h4>
            <div>
              <span style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>Coming Soon!</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--gray-200)', paddingTop: '2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>
            &copy; {currentYear} Shareat. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
