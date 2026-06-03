import { motion } from 'framer-motion';
import { ContattiFormSection } from '@/sections/ContattiFormSection';

export function Contatti() {
  return (
    <main>
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[#1a3a6b] to-[#0d2240] pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[#f47820] font-bold uppercase text-sm tracking-widest mb-3"
          >
            Siamo a tua disposizione
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4"
          >
            Contatti
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg max-w-xl mx-auto"
          >
            Contattaci per un preventivo gratuito o per qualsiasi informazione sui nostri servizi.
            Rispondiamo entro 24 ore lavorative.
          </motion.p>
        </div>
      </section>

      <ContattiFormSection />

      {/* Mappa */}
      <section className="h-80 w-full">
        <iframe
          title="Sede Se.co. Transport"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2968.123!2d12.6167!3d42.0333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f60c0e0000001%3A0x0!2sVia+Pietro+Nenni+10+Monterotondo!5e0!3m2!1sit!2sit!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </main>
  );
}
