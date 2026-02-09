import { motion } from 'framer-motion';
import {
  Shield,
  HeartPulse,
  GraduationCap,
  Users,
  FileText,
  Landmark,
  Handshake,
  ClipboardCheck,
  Phone,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const mainServices = [
  {
    icon: Shield,
    title: 'Rappresentanza e Tutela',
    description: 'Rappresentanza sindacale e datoriale a livello nazionale e territoriale. Tutela degli interessi delle imprese del settore sanitario nei confronti delle istituzioni e degli organismi paritetici.',
    features: ['Tavoli di lavoro istituzionali', 'Centro Studi', 'Relazioni sindacali'],
  },
  {
    icon: HeartPulse,
    title: 'Welfare Sanitario EBG',
    description: 'Accesso al welfare sanitario integrativo tramite EBG Salute. Copertura completa che include malattie pregresse, ricoveri, visite specialistiche, ticket e trasporti sanitari.',
    features: ['Rimborsi ticket', 'Visite specialistiche', 'Fisioterapia', 'Ricoveri'],
  },
  {
    icon: GraduationCap,
    title: 'Formazione Professionale',
    description: 'Corsi di aggiornamento professionale, formazione continua e accesso ai fondi interprofessionali per la crescita delle competenze.',
    features: ['Corsi di aggiornamento', 'Fondi interprofessionali', 'Certificazioni'],
  },
  {
    icon: Users,
    title: 'Networking e Reti',
    description: 'Creazione di reti territoriali, eventi di networking e opportunità di collaborazione tra imprese del settore sanitario.',
    features: ['Eventi di networking', 'Aperitivi socio-sanitari', 'Conferenze'],
  },
];

const additionalServices = [
  {
    icon: FileText,
    title: 'CCNL e Contrattistica',
    description: 'Assistenza su contratti collettivi nazionali di lavoro, normative e gestione delle relazioni sindacali.',
  },
  {
    icon: Landmark,
    title: 'Finanza Agevolata',
    description: 'Supporto per mediazione creditizia, consorzi fidi, cessione del quinto e accesso a fondi pubblici.',
  },
  {
    icon: Handshake,
    title: 'Consulenza Aziendale',
    description: 'Supporto specializzato per imprese sanitarie su certificazioni, accreditamenti e gestione aziendale.',
  },
  {
    icon: ClipboardCheck,
    title: 'Ente Bilaterale',
    description: 'Gestione organismi paritetici, asseverazioni, sicurezza sul lavoro e comitati anticovid.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export function Servizi() {
  const { ref: mainRef, isVisible: mainVisible } = useScrollAnimation<HTMLElement>();
  const { ref: additionalRef, isVisible: additionalVisible } = useScrollAnimation<HTMLElement>();

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 gradient-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-4">
              I Nostri Servizi
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Servizi per le Imprese
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Una gamma completa di servizi per supportare le imprese del settore
              sanitario in ogni aspetto della loro attività.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section ref={mainRef} className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={mainVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-healthcare/10 text-healthcare rounded-full text-sm font-medium mb-4">
              Servizi Principali
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Cosa Offriamo
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Servizi completi per la rappresentanza, il welfare, la formazione
              e lo sviluppo delle imprese sanitarie.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={mainVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 gap-8"
          >
            {mainServices.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="bg-gray-50 rounded-2xl p-8 hover:bg-healthcare/5 transition-colors duration-300"
              >
                <div className="w-14 h-14 bg-healthcare/10 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-healthcare" />
                </div>
                <h3 className="text-xl font-semibold text-navy mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-healthcare rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Additional Services */}
      <section ref={additionalRef} className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={additionalVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-navy/10 text-navy rounded-full text-sm font-medium mb-4">
              Altri Servizi
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Supporto Completo
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ulteriori servizi per rispondere a tutte le esigenze delle imprese associate.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={additionalVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {additionalServices.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-navy/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-navy" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-navy to-navy-light rounded-3xl p-8 lg:p-12 text-center text-white"
          >
            <Phone className="w-12 h-12 text-healthcare mx-auto mb-6" />
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Hai Bisogno di Maggiori Informazioni?
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              Il nostro team è a disposizione per fornirti tutti i dettagli sui servizi
              e aiutarti a scegliere le soluzioni più adatte alla tua impresa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-healthcare hover:bg-healthcare-light text-white transition-all duration-300 hover:scale-105 group"
              >
                <Link to="/contatti">
                  Contattaci
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-white hover:text-navy transition-all duration-300"
              >
                <a href="tel:+390687153823">
                  +39 0687 153823
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
