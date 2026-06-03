import { ServiziOverviewSection } from '@/sections/ServiziOverviewSection';
import { ServiziAggiuntiviSection } from '@/sections/ServiziAggiuntiviSection';
import { CTABannerSection } from '@/sections/CTABannerSection';
import { motion } from 'framer-motion';

export function Servizi() {
  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[#1a3a6b] to-[#0d2240] py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[#f47820] font-bold uppercase text-sm tracking-widest mb-3"
          >
            Cosa facciamo
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4"
          >
            I Nostri Servizi
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg max-w-2xl mx-auto"
          >
            Cinque aree di competenza più servizi complementari per rispondere a ogni esigenza
            di trasporto, logistica e supporto operativo.
          </motion.p>
        </div>
      </section>

      <ServiziOverviewSection />
      <ServiziAggiuntiviSection />
      <CTABannerSection />
    </main>
  );
}
