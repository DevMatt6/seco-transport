import { motion } from 'framer-motion';
import { 
  Building2, 
  HeartPulse, 
  Activity, 
  Home, 
  FlaskConical, 
  Stethoscope,
  Users,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const sectors = [
  {
    icon: Building2,
    title: 'Imprese Sanitarie',
    description: 'Strutture sanitarie private, cliniche, poliambulatori e centri medici.',
  },
  {
    icon: HeartPulse,
    title: 'Socio-sanitario',
    description: 'Servizi di assistenza sociale e sanitaria integrata.',
  },
  {
    icon: Activity,
    title: 'Riabilitazione',
    description: 'Centri di riabilitazione e fisioterapia.',
  },
  {
    icon: Home,
    title: 'Assistenza Domiciliare',
    description: 'Servizi di assistenza e cura a domicilio.',
  },
  {
    icon: FlaskConical,
    title: 'Laboratori',
    description: 'Laboratori di analisi cliniche e diagnostica.',
  },
  {
    icon: Stethoscope,
    title: 'Dispositivi Medici',
    description: 'Imprese del settore dispositivi medici e tecnologie sanitarie.',
  },
];

const projects = [
  {
    title: 'Donne in Sanità',
    description: 'Progetto dedicato alla valorizzazione del ruolo delle donne nel settore sanitario.',
    icon: Users,
  },
  {
    title: 'Screening Posturale',
    description: 'Campagne di prevenzione con screening posturali gratuiti per gli associati.',
    icon: Activity,
  },
  {
    title: 'Sport e Benessere',
    description: 'Integrazione tra attività sportiva e salute per il benessere completo.',
    icon: HeartPulse,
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

export function Sanita() {
  const { ref: sectorsRef, isVisible: sectorsVisible } = useScrollAnimation<HTMLElement>();
  const { ref: projectsRef, isVisible: projectsVisible } = useScrollAnimation<HTMLElement>();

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
              Il Nostro Settore
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              La Nostra Sanità
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Rappresentiamo e tuteliamo le imprese che operano in ambito sanitario, 
              sociosanitario, prevenzione, riabilitazione e benessere.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sectors Grid */}
      <section ref={sectorsRef} className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={sectorsVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-healthcare/10 text-healthcare rounded-full text-sm font-medium mb-4">
              Settori
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Aree di Intervento
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Copriamo tutti i settori della sanità privata e del benessere.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={sectorsVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {sectors.map((sector) => (
              <motion.div
                key={sector.title}
                variants={itemVariants}
                className="bg-gray-50 rounded-xl p-6 hover:bg-healthcare/5 transition-colors duration-300"
              >
                <div className="w-14 h-14 bg-healthcare/10 rounded-xl flex items-center justify-center mb-4">
                  <sector.icon className="w-7 h-7 text-healthcare" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">{sector.title}</h3>
                <p className="text-gray-600 text-sm">{sector.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={projectsVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-navy/10 text-navy rounded-full text-sm font-medium mb-4">
              Progetti Speciali
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Iniziative in Corso
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Progetti dedicati alla prevenzione, all'inclusione e al benessere.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={projectsVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-healthcare/10 rounded-xl flex items-center justify-center mb-6">
                  <project.icon className="w-8 h-8 text-healthcare" />
                </div>
                <h3 className="text-xl font-semibold text-navy mb-3">{project.title}</h3>
                <p className="text-gray-600 leading-relaxed">{project.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Fai Parte del Cambiamento
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Unisciti a Confimea Sanità e contribuisci a costruire una sanità migliore.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-healthcare hover:bg-healthcare-dark text-white shadow-button transition-all duration-300 hover:scale-105 group"
            >
              <Link to="/contatti">
                Diventa Associato
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
