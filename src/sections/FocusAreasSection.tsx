import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Heart, Leaf, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const focusAreas = [
  {
    icon: Building2,
    title: 'Le Imprese nella Sanità',
    description: 'Rappresentiamo e tuteliamo le imprese che operano nel settore sanitario, sociosanitario, prevenzione e riabilitazione.',
    link: '/sanita',
    color: 'bg-navy',
    hoverColor: 'group-hover:bg-navy-light',
  },
  {
    icon: Heart,
    title: 'La Sanità nell\'Impresa',
    description: 'Promuoviamo il welfare sanitario integrativo e i servizi di assistenza per migliorare la qualità della vita lavorativa.',
    link: '/servizi',
    color: 'bg-healthcare',
    hoverColor: 'group-hover:bg-healthcare-light',
  },
  {
    icon: Leaf,
    title: 'Sostenibilità e Impresa',
    description: 'Sviluppiamo progetti di sostenibilità ambientale, sociale ed economica per una sanità responsabile.',
    link: '/sostenibilita',
    color: 'bg-cyan-soft',
    hoverColor: 'group-hover:bg-cyan-400',
    iconColor: 'text-navy',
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

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function FocusAreasSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-healthcare/10 text-healthcare rounded-full text-sm font-medium mb-4">
            I Nostri Focus
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4">
            Tre Pilastri per la Sanità
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Un approccio integrato che unisce imprese, sanità e sostenibilità 
            per costruire un futuro migliore.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {focusAreas.map((area) => (
            <motion.div
              key={area.title}
              variants={cardVariants}
              className="group"
            >
              <Link to={area.link} className="block h-full">
                <div className="relative h-full bg-white rounded-2xl shadow-card overflow-hidden transition-all duration-300 group-hover:shadow-card-hover group-hover:-translate-y-2 border border-gray-100">
                  {/* Icon Header */}
                  <div className={`${area.color} ${area.hoverColor} transition-colors duration-300 p-8`}>
                    <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                      <area.icon
                        className={`w-8 h-8 ${area.iconColor || 'text-white'}`}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-healthcare transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {area.description}
                    </p>
                    <div className="flex items-center text-healthcare font-medium">
                      <span>Scopri di più</span>
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
