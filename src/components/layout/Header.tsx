import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Chi Siamo', href: '/chi-siamo' },
  {
    label: 'Servizi',
    href: '/servizi',
    children: [
      { label: 'Trasporti Nazionali & Internazionali', href: '/servizi/trasporti' },
      { label: 'Logistica & Facchinaggio', href: '/servizi/logistica' },
      { label: 'Traslochi Completi', href: '/servizi/traslochi' },
      { label: 'Corriere & Servizio Consegne', href: '/servizi/corriere' },
      { label: 'Gestione Magazzini', href: '/servizi/magazzini' },
    ],
  },
  { label: 'Contatti', href: '/contatti' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  // Quando scrolled: sfondo bianco, testo blu. Quando transparent: sfondo trasparente, testo bianco.
  const transparent = !isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg py-3'
          : 'bg-transparent border-b border-white/20 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Logo — bianco quando trasparente, originale quando scrolled */}
        <Link to="/" className="flex items-center">
          <img
            src="/logo-seco.svg"
            alt="Se.co. Transport Srl"
            className={`h-10 w-auto transition-all duration-300 ${
              transparent ? 'brightness-0 invert' : ''
            }`}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                    location.pathname.startsWith('/servizi')
                      ? 'text-[#f47820]'
                      : transparent
                      ? 'text-white hover:text-[#f47820]'
                      : 'text-[#1a3a6b] hover:text-[#f47820]'
                  }`}
                >
                  {item.label}
                  <ChevronDown className="w-4 h-4" />
                </button>
                <AnimatePresence>
                  {openDropdown === item.href && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block px-4 py-2.5 text-sm text-[#1a3a6b] hover:bg-orange-50 hover:text-[#f47820] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                to={item.href}
                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                  location.pathname === item.href
                    ? 'text-[#f47820]'
                    : transparent
                    ? 'text-white hover:text-[#f47820]'
                    : 'text-[#1a3a6b] hover:text-[#f47820]'
                }`}
              >
                {item.label}
              </Link>
            )
          )}
          <Link
            to="/contatti"
            className="ml-3 px-5 py-2.5 bg-[#f47820] text-white text-sm font-bold rounded-full hover:bg-[#d4651a] transition-colors shadow-md"
          >
            Richiedi Preventivo
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 transition-colors ${
            transparent ? 'text-white' : 'text-[#1a3a6b]'
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu — sempre bianco */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <div key={item.href}>
                  <Link
                    to={item.href}
                    className="block px-3 py-2.5 text-sm font-semibold text-[#1a3a6b] hover:text-[#f47820] rounded-md hover:bg-orange-50 transition-colors"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 flex flex-col gap-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block px-3 py-2 text-sm text-gray-600 hover:text-[#f47820] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/contatti"
                className="mt-3 px-5 py-3 bg-[#f47820] text-white text-sm font-bold rounded-full text-center hover:bg-[#d4651a] transition-colors"
              >
                Richiedi Preventivo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
