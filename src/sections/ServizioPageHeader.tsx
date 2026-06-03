import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface ServizioPageHeaderProps {
  titolo: string;
  categoria: string;
}

export function ServizioPageHeader({ titolo, categoria }: ServizioPageHeaderProps) {
  return (
    <section className="pt-20 bg-gradient-to-br from-[#1a3a6b] via-[#1e4a8a] to-[#0d2240] pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4">

        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-1.5 text-sm mb-6"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 text-gray-600" />
          <Link to="/servizi" className="text-gray-400 hover:text-white transition-colors">Servizi</Link>
          <ChevronRight className="w-4 h-4 text-gray-600" />
          <span className="text-[#f47820] font-semibold">{categoria}</span>
        </motion.nav>

        {/* Titolo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="mb-2"
        >
          <span className="block text-[#f47820] font-bold uppercase text-xs tracking-[0.2em] mb-2">{categoria}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            {titolo}
          </h1>
        </motion.div>

      </div>
    </section>
  );
}
