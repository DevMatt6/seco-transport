import { motion } from 'framer-motion';
import { 
  Leaf, 
  Recycle, 
  Sun, 
  Droplets, 
  TreePine, 
  Heart,
  TrendingUp,
  Users,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const pillars = [
  {
    icon: Leaf,
    title: 'Ambiente',
    description: 'Promuoviamo pratiche sostenibili per ridurre l\'impatto ambientale delle imprese sanitarie.',
    color: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    icon: Heart,
    title: 'Sociale',
    description: 'Ci impegniamo per l\'inclusione, la diversità e il benessere delle persone.',
    color: 'bg-rose-100',
    iconColor: 'text-rose-600',
  },
  {
    icon: TrendingUp,
    title: 'Economico',
    description: 'Sosteniamo la crescita sostenibile delle imprese del settore sanitario.',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
];

const initiatives = [
  {
    icon: Sun,
    title: 'Energia Sostenibile',
    description: 'Promozione dell\'uso di fonti energetiche rinnovabili nelle strutture sanitarie.',
  },
  {
    icon: Recycle,
    title: 'Gestione Rifiuti',
    description: 'Supporto nella gestione sostenibile dei rifiuti sanitari.',
  },
  {
    icon: Droplets,
    title: 'Risparmio Idrico',
    description: 'Iniziative per ottimizzare il consumo di acqua nelle strutture.',
  },
  {
    icon: TreePine,
    title: 'Green Building',
    description: 'Certificazioni ambientali per strutture sanitarie eco-sostenibili.',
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

export function Sostenibilita() {
  const { ref: pillarsRef, isVisible: pillarsVisible } = useScrollAnimation<HTMLElement>();
  const { ref: initiativesRef, isVisible: initiativesVisible } = useScrollAnimation<HTMLElement>();

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-green-900 via-navy to-navy">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-64 h-64 bg-green-400 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-healthcare/30 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-4">
              Sostenibilità
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Nuova Cultura d'Impresa
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Promuoviamo uno sviluppo sostenibile che bilancia ambiente, 
              sociale ed economia per una sanità responsabile.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Three Pillars */}
      <section ref={pillarsRef} className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={pillarsVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
              I Tre Pilastri
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Sviluppo Sostenibile
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Un approccio integrato che considera l'equilibrio tra ambiente, 
              sociale ed economia.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={pillarsVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-3 gap-8"
          >
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={itemVariants}
                className="text-center"
              >
                <div className={`${pillar.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <pillar.icon className={`w-10 h-10 ${pillar.iconColor}`} />
                </div>
                <h3 className="text-xl font-semibold text-navy mb-3">{pillar.title}</h3>
                <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Initiatives */}
      <section ref={initiativesRef} className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={initiativesVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-healthcare/10 text-healthcare rounded-full text-sm font-medium mb-4">
              Iniziative
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Progetti in Corso
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Iniziative concrete per rendere le imprese sanitarie più sostenibili.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={initiativesVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {initiatives.map((initiative) => (
              <motion.div
                key={initiative.title}
                variants={itemVariants}
                className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <initiative.icon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">{initiative.title}</h3>
                <p className="text-gray-600 text-sm">{initiative.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Welfare Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-rose-100 text-rose-700 rounded-full text-sm font-medium mb-4">
                Welfare Aziendale
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-6">
                Benessere dei Lavoratori
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  La sostenibilità sociale passa anche attraverso il benessere dei lavoratori. 
                  Promuoviamo il welfare aziendale come strumento di crescita sostenibile.
                </p>
                <p>
                  Attraverso EBG Salute, offriamo ai dipendenti delle imprese associate 
                  accesso a servizi sanitari integrativi, formazione su stile di vita sano 
                  e programmi di prevenzione.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-rose-50 to-healthcare/10 rounded-3xl p-8"
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                  <Users className="w-10 h-10 text-healthcare mx-auto mb-3" />
                  <div className="text-2xl font-bold text-navy mb-1">10k+</div>
                  <div className="text-sm text-gray-600">Dipendenti Coperti</div>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                  <Heart className="w-10 h-10 text-rose-500 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-navy mb-1">100%</div>
                  <div className="text-sm text-gray-600">Malattie Pregresse</div>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm col-span-2">
                  <Leaf className="w-10 h-10 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-navy mb-1">Welfare Sostenibile</div>
                  <div className="text-sm text-gray-600">Per imprese e lavoratori</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-green-900 to-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Leaf className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Costruiamo un Futuro Sostenibile
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Unisciti a noi nella trasformazione verde del settore sanitario.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-healthcare hover:bg-healthcare-light text-white transition-all duration-300 hover:scale-105 group"
            >
              <Link to="/contatti">
                Scopri Come
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
