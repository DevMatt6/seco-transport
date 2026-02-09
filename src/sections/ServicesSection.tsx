import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Shield, 
  HeartPulse, 
  GraduationCap, 
  Users, 
  FileText,
  ArrowRight 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const services = [
  {
    icon: Shield,
    title: 'Rappresentanza e Tutela',
    description: 'Rappresentanza sindacale e datoriale, tutela degli interessi delle imprese del settore sanitario.',
  },
  {
    icon: HeartPulse,
    title: 'Welfare Sanitario',
    description: 'Accesso al welfare sanitario integrativo tramite EBG Salute: rimborsi, visite, ricoveri e assistenza.',
  },
  {
    icon: GraduationCap,
    title: 'Formazione Professionale',
    description: 'Corsi di aggiornamento, formazione continua e accesso ai fondi interprofessionali.',
  },
  {
    icon: Users,
    title: 'Networking e Reti',
    description: 'Creazione di reti territoriali, eventi di networking e opportunità di collaborazione.',
  },
  {
    icon: FileText,
    title: 'CCNL e Contrattistica',
    description: 'Assistenza su contratti collettivi, normative e gestione delle relazioni sindacali.',
  },
  {
    icon: Shield,
    title: 'Consulenza Aziendale',
    description: 'Supporto specializzato per imprese sanitarie su finanza agevolata, certificazioni e accreditamenti.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Column - Header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <span className="inline-block px-4 py-2 bg-navy/10 text-navy rounded-full text-sm font-medium mb-4">
              I Nostri Servizi
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-6">
              Un Servizio Completo per le Imprese
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Offriamo una gamma completa di servizi per supportare le imprese 
              del settore sanitario in ogni aspetto della loro attività, dalla 
              rappresentanza alla formazione, dal welfare alla consulenza.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-navy hover:bg-navy-light text-white transition-all duration-300 hover:scale-105 group"
            >
              <Link to="/servizi">
                Tutti i Servizi
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>

          {/* Right Column - Services Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            className="lg:col-span-2 grid sm:grid-cols-2 gap-6"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="group bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-healthcare/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-healthcare transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-healthcare group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2 group-hover:text-healthcare transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
