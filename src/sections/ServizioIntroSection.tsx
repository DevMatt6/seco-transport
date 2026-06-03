import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface ServizioIntroSectionProps {
  titolo: string;
  descrizione: string;
  immagine: string;
  altImmagine: string;
}

export function ServizioIntroSection({
  titolo,
  descrizione,
  immagine,
  altImmagine,
}: ServizioIntroSectionProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left: immagine */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src={immagine}
                alt={altImmagine}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#f47820]/10 rounded-3xl -z-10" />
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#1a3a6b]/10 rounded-2xl -z-10" />
          </motion.div>

          {/* Right: testo + bottoni */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="inline-block text-[#f47820] font-bold uppercase text-sm tracking-widest mb-3">
              Il Servizio
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1a3a6b] mb-5 leading-tight">
              {titolo}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              {descrizione}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-[#f47820] hover:bg-[#d4651a] text-white font-bold rounded-full px-8 shadow-md transition-all hover:scale-105"
              >
                <Link to="/contatti">
                  Richiedi Preventivo
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#1a3a6b]/30 text-[#1a3a6b] hover:bg-[#1a3a6b] hover:text-white rounded-full px-8 transition-all"
              >
                <Link to="/contatti">Contattaci</Link>
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
