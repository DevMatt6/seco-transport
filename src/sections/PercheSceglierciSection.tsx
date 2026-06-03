import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, MapPin, ShieldCheck, Headphones, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const motivi = [
  {
    icon: Clock,
    title: 'Puntualità garantita',
    description: 'Rispettiamo i tempi di consegna concordati. Il tuo tempo è prezioso e lo sappiamo.',
  },
  {
    icon: MapPin,
    title: 'Copertura capillare',
    description: 'Operiamo su tutto il territorio nazionale e gestiamo spedizioni verso i principali paesi europei e internazionali.',
  },
  {
    icon: ShieldCheck,
    title: 'Affidabilità e sicurezza',
    description: 'Ogni trasporto è gestito con cura e professionalità. Le tue merci sono in mani sicure.',
  },
  {
    icon: Headphones,
    title: 'Supporto dedicato',
    description: 'Un team sempre disponibile per seguirti prima, durante e dopo ogni operazione logistica.',
  },
];

export function PercheSceglierciSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-[#f47820] font-bold uppercase text-sm tracking-widest mb-3">Perché sceglierci</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a3a6b] mb-6 leading-tight">
              Partner affidabile per la tua logistica
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Se.co. Transport Srl nasce dall’esigenza di offrire un servizio di trasporto e logistica
              moderno, efficiente e personalizzato. Ogni cliente è unico e ogni esigenza merita
              una soluzione su misura.
            </p>
            <Link
              to="/chi-siamo"
              className="inline-flex items-center gap-2 bg-[#1a3a6b] hover:bg-[#0d2240] text-white font-bold px-7 py-3.5 rounded-full shadow-md transition-all hover:scale-105"
            >
              Scopri chi siamo
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Right: Feature list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {motivi.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-gray-100 hover:border-[#f47820]/30 hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 bg-[#f47820]/10 rounded-xl flex items-center justify-center mb-4">
                  <m.icon className="w-5 h-5 text-[#f47820]" />
                </div>
                <h3 className="text-[#1a3a6b] font-bold mb-2">{m.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{m.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
