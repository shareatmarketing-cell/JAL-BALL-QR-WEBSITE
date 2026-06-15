import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useRouter, Link } from '../router';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Benefits', href: '#benefits' },
  { name: 'Nutrition', href: '#nutrition' },
  { name: 'Our Story', href: '#story' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentPath } = useRouter();

  const renderLink = (link, styleProps, onMouseEnter = null, onMouseLeave = null, extraProps = {}) => {
    const isHash = link.href.startsWith('#');
    const targetHref = isHash && currentPath !== '/mint' ? `/mint${link.href}` : link.href;

    if (isHash && currentPath === '/mint') {
      return (
        <a
          key={link.name}
          href={targetHref}
          style={styleProps}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          {...extraProps}
        >
          {link.name}
        </a>
      );
    }

    return (
      <Link
        key={link.name}
        to={targetHref}
        style={styleProps}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        {...extraProps}
      >
        {link.name}
      </Link>
    );
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      width: '100%',
      backgroundColor: 'var(--brand-cream)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '4rem' }}>
          {/* Logo */}
          <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
            <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--brand-red)', textDecoration: 'none' }}>
              Shareat
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
            {navLinks.map((link) =>
              renderLink(
                link,
                {
                  color: 'var(--gray-700)',
                  fontWeight: 500,
                  fontSize: '0.95rem',
                  transition: 'color 0.2s',
                  textDecoration: 'none',
                },
                (e) => (e.target.style.color = 'var(--brand-red)'),
                (e) => (e.target.style.color = 'var(--gray-700)')
              )
            )}
            {renderLink(
              { name: 'Buy Now', href: '#buy' },
              {
                backgroundColor: 'var(--brand-yellow)',
                color: 'var(--brand-red)',
                padding: '0.5rem 1.5rem',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '0.95rem',
                transition: 'background-color 0.2s',
                textDecoration: 'none',
              },
              (e) => (e.target.style.backgroundColor = '#e6c000'),
              (e) => (e.target.style.backgroundColor = 'var(--brand-yellow)')
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              display: 'none',
              color: 'var(--gray-700)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
            }}
            aria-label="Toggle menu"
            className="mobile-hamburger"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div style={{
          backgroundColor: 'var(--brand-cream)',
          borderTop: '1px solid var(--gray-100)',
          padding: '0.5rem 1rem 1.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        }}>
          {navLinks.map((link) =>
            renderLink(
              link,
              {
                display: 'block',
                padding: '0.5rem 0.75rem',
                color: 'var(--gray-700)',
                fontWeight: 500,
                borderRadius: '0.375rem',
                textDecoration: 'none',
              },
              null,
              null,
              { onClick: () => setIsOpen(false) }
            )
          )}
          <div style={{ paddingTop: '1rem' }}>
            {renderLink(
              { name: 'Buy Now', href: '#buy' },
              {
                display: 'block',
                textAlign: 'center',
                backgroundColor: 'var(--brand-yellow)',
                color: 'var(--brand-red)',
                padding: '0.75rem 1.5rem',
                borderRadius: '9999px',
                fontWeight: 700,
                textDecoration: 'none',
              },
              null,
              null,
              { onClick: () => setIsOpen(false) }
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .mobile-hamburger { display: none !important; }
          .desktop-nav { display: flex !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
