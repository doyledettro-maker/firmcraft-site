import Link from 'next/link'
import { FirmcraftLogotype } from './home/FirmcraftLogotype'

type FooterLink = { label: string; href: string; external?: boolean }
type FooterColumn = { heading: string; links: FooterLink[] }

const COLUMNS: FooterColumn[] = [
  {
    heading: 'Practice',
    links: [
      { label: 'Advisory', href: '/advisory' },
      { label: 'How We Work', href: '/how-we-work' },
      { label: 'Managed AI Services', href: '/managed-ai-services' },
      { label: 'Data Sovereignty', href: '/sovereignty' },
      { label: 'Adaptable Software', href: '/adaptable-software' },
      { label: 'Commissioned Software', href: '/commissioned-software' },
      { label: 'Partner Firms', href: '/partners' },
    ],
  },
  {
    heading: 'Firm',
    links: [
      { label: 'Selected Work', href: '/work' },
      { label: 'About', href: '/about' },
      { label: 'Resources', href: '/resources' },
      { label: 'The Diagnostic', href: '/diagnostic' },
      { label: 'Contact', href: '/contact' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/doyledettro', external: true },
    ],
  },
  {
    heading: 'Small business',
    links: [{ label: 'Firmcraft for small business', href: '/for-small-business' }],
  },
  {
    heading: 'Related',
    links: [
      { label: 'SkillCalibrate', href: 'https://skillcalibrate.com', external: true },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="brand">
            <Link href="/" aria-label="Firmcraft home" className="lf-brand">
              <FirmcraftLogotype height={20} />
            </Link>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading} className="col">
              <div className="col-heading">{col.heading}</div>
              <ul>
                {col.links.map((link) => (
                  <li key={`${col.heading}-${link.href}-${link.label}`}>
                    {link.external ? (
                      <a
                        href={link.href}
                        rel={link.href.startsWith('http') ? 'noopener' : undefined}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="legal">
          <span>© {new Date().getFullYear()} Firmcraft</span>
          <nav aria-label="Legal" className="legal-links">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
