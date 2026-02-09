import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, MapPin, Award } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const values = [
  {
    icon: Heart,
    title: 'Cittadino al Centro',
    description: 'La persona è al centro della buona sanità. Ogni nostra azione è orientata al benessere dei cittadini.',
  },
  {
    icon: Target,
    title: 'Prevenzione',
    description: 'Promuoviamo attivamente la prevenzione e gli screening per una sanità proattiva.',
  },
  {
    icon: Users,
    title: 'Inclusione',
    description: 'Crediamo in una sanità accessibile a tutti, senza distinzioni di genere, etnia o condizione sociale.',
  },
  {
    icon: Award,
    title: 'Eccellenza',
    description: 'Puntiamo all\'eccellenza in ogni servizio, rappresentando le migliori imprese del settore.',
  },
];

const team = [
  {
    name: 'Giorgio Asquini',
    role: 'Presidente Nazionale',
    description: 'Guida la federazione con visione strategica e dedizione al settore sanitario.',
  },
  {
    name: 'Sandro Rosiglioni',
    role: 'Vice Presidente Nazionale',
    description: 'Esperto di relazioni istituzionali e sviluppo territoriale.',
  },
  {
    name: 'Alessia Costarelli',
    role: 'Presidente Regione Lazio',
    description: 'Attiva promotrice di iniziative sanitarie nel territorio laziale.',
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

export function ChiSiamo() {
  const { ref: missionRef, isVisible: missionVisible } = useScrollAnimation<HTMLElement>();
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation<HTMLElement>();
  const { ref: teamRef, isVisible: teamVisible } = useScrollAnimation<HTMLElement>();

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 gradient-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-4">
              Chi Siamo
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              La Nostra Storia
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Confimea Sanità è la Federazione settoriale di Confimea Imprese dedicata 
              al settore della sanità, della salute e del benessere.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section ref={missionRef} className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={missionVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-healthcare/10 text-healthcare rounded-full text-sm font-medium mb-4">
                La Nostra Missione
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-6">
                Insieme per una Sanità Migliore
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  CONFIMEA SANITÀ è la Federazione di Confimea Imprese che si occupa di tutte 
                  le imprese e le Associazioni di Impresa nel Settore della Sanità e della Salute.
                </p>
                <p>
                  Rappresenta e tutela le realtà imprenditoriali che operano in ambito sanitario, 
                  sociosanitario, prevenzione, riabilitazione, benessere, sport integrato alla salute, 
                  assistenza domiciliare, laboratori, dispositivi medici e molto altro.
                </p>
                <p>
                  La nostra missione è promuovere una sanità sostenibile, con il cittadino al centro, 
                  attraverso la prevenzione, l\'inclusione e l\'internazionalizzazione.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={missionVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-cyan-soft/30 to-healthcare/10 rounded-3xl p-8 lg:p-12">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl p-6 shadow-card text-center">
                    <Target className="w-10 h-10 text-healthcare mx-auto mb-3" />
                    <h3 className="font-semibold text-navy mb-1">Mission</h3>
                    <p className="text-sm text-gray-600">Rappresentare e tutelare</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-card text-center">
                    <Eye className="w-10 h-10 text-navy mx-auto mb-3" />
                    <h3 className="font-semibold text-navy mb-1">Vision</h3>
                    <p className="text-sm text-gray-600">Sanità sostenibile</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-card text-center col-span-2">
                    <MapPin className="w-10 h-10 text-healthcare mx-auto mb-3" />
                    <h3 className="font-semibold text-navy mb-1">Sede</h3>
                    <p className="text-sm text-gray-600">
                      Via Ippolito Nievo, 61 - 00153 Roma (RM)
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={valuesVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-navy/10 text-navy rounded-full text-sm font-medium mb-4">
              I Nostri Valori
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              I Principi che Ci Guidano
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Valori fondamentali che orientano ogni nostra azione e decisione.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={valuesVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-healthcare/10 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-healthcare" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={teamVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-healthcare/10 text-healthcare rounded-full text-sm font-medium mb-4">
              La Nostra Squadra
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Leadership e Territorio
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Un team dedicato che guida la federazione a livello nazionale e territoriale.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={teamVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-3 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                className="bg-gray-50 rounded-2xl p-8 text-center"
              >
                <div className="w-24 h-24 bg-navy/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-12 h-12 text-navy/40" />
                </div>
                <h3 className="text-xl font-semibold text-navy mb-1">{member.name}</h3>
                <p className="text-healthcare font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
