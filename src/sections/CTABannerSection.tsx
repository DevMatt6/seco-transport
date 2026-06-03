import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function CTABannerSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a3a6b] to-[#0d2240]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#f47820]/15 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5"
        >
          Hai bisogno di un preventivo?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-300 text-lg max-w-2xl mx-auto mb-10"
        >
          Contattaci oggi stesso. Il nostro team è pronto a fornirti una soluzione su misura
          per le tue esigenze di trasporto e logistica.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg" className="bg-[#f47820] hover:bg-[#d4651a] text-white font-bold rounded-full px-10 shadow-lg transition-all hover:scale-105">
            <Link to="/contatti">
              Contattaci Ora
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white hover:text-[#1a3a6b] rounded-full px-10 transition-all">
            <a href="tel:+3915343711100">
              <Phone className="mr-2 w-5 h-5" />
              Chiama Ora
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
