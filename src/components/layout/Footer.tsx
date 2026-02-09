import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Linkedin, Instagram, Youtube } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Chi Siamo', href: '/chi-siamo' },
  { label: 'Business Square', href: '/business-square' },
  { label: 'La Nostra Sanità', href: '/sanita' },
  { label: 'Sostenibilità', href: '/sostenibilita' },
  { label: 'Servizi', href: '/servizi' },
  { label: 'Eventi', href: '/eventi' },
  { label: 'Contatti', href: '/contatti' },
];

const services = [
  { label: 'Rappresentanza', href: '/servizi' },
  { label: 'Welfare Sanitario', href: '/servizi' },
  { label: 'Formazione', href: '/servizi' },
  { label: 'Networking', href: '/servizi' },
  { label: 'CCNL', href: '/servizi' },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Logo & About */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <img
                src="/logo-confimea.png"
                alt="Confimea Sanità"
                className="h-16 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Confimea Sanità è la Federazione di Confimea Imprese dedicata al settore 
              della sanità, della salute, del benessere e delle attività correlate.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/confimea"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-healthcare transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/confimea-sanita"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-healthcare transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/confimeasanita"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-healthcare transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@confimea"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-healthcare transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Link Rapidi</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Servizi</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contatti</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-healthcare flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Via Ippolito Nievo, 61<br />
                  00153 Roma (RM), Italia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-healthcare flex-shrink-0" />
                <a
                  href="tel:+390687153823"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  +39 0687 153823
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-healthcare flex-shrink-0" />
                <a
                  href="mailto:segreteria@confimeasanita.org"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  segreteria@confimeasanita.org
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Confimea Sanità. Tutti i diritti riservati.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/cookie" className="text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
              <Link to="/note-legali" className="text-gray-400 hover:text-white transition-colors">
                Note Legali
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
