import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

const serviziLinks = [
  { label: 'Trasporti Nazionali & Internazionali', href: '/servizi/trasporti' },
  { label: 'Logistica & Facchinaggio', href: '/servizi/logistica' },
  { label: 'Traslochi Completi', href: '/servizi/traslochi' },
  { label: 'Corriere & Servizio Consegne', href: '/servizi/corriere' },
  { label: 'Gestione Magazzini', href: '/servizi/magazzini' },
];

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Chi Siamo', href: '/chi-siamo' },
  { label: 'Servizi', href: '/servizi' },
  { label: 'Contatti', href: '/contatti' },
];

export function Footer() {
  return (
    <footer className="bg-[#1a3a6b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src="/logo-seco.svg"
                alt="Se.co. Transport Srl"
                className="h-10 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Trasporti, logistica e soluzioni integrate per aziende e privati. Affidabilità e professionalità al servizio del tuo business.
            </p>
          </div>

          {/* Servizi */}
          <div>
            <h3 className="text-[#f47820] font-bold uppercase text-sm tracking-widest mb-4">I Nostri Servizi</h3>
            <ul className="flex flex-col gap-2">
              {serviziLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-300 text-sm hover:text-[#f47820] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#f47820] font-bold uppercase text-sm tracking-widest mb-4">Link Utili</h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-300 text-sm hover:text-[#f47820] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h3 className="text-[#f47820] font-bold uppercase text-sm tracking-widest mb-4">Contatti</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#f47820] mt-0.5 shrink-0" />
                <span className="text-gray-300 text-sm">Via Pietro Nenni, 10<br />00015 Monterotondo (RM)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#f47820] shrink-0" />
                <a href="tel:+3915343711100" className="text-gray-300 text-sm hover:text-[#f47820] transition-colors">15343711100</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#f47820] shrink-0" />
                <a href="mailto:info@secotransport.it" className="text-gray-300 text-sm hover:text-[#f47820] transition-colors">info@secotransport.it</a>
              </li>
            </ul>
            <div className="mt-4 text-xs text-gray-500">
              P.IVA: 15343711100<br />
              ATECO 52.24.40
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-400 text-xs">&copy; {new Date().getFullYear()} Se.co. Transport Srl — Tutti i diritti riservati</p>
          <p className="text-gray-500 text-xs">P.IVA 15343711100</p>
        </div>
      </div>
    </footer>
  );
}
