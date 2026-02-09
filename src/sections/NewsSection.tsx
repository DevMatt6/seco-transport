import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const news = [
  {
    id: 1,
    title: 'Conferenza "Sanità, prevenzione e territorio"',
    excerpt: 'Appuntamento a Viterbo il 29 gennaio 2026 per discutere del futuro della sanità territoriale.',
    date: '29 Gennaio 2026',
    location: 'Viterbo',
    category: 'Evento',
    image: '/news-1.jpg',
  },
  {
    id: 2,
    title: 'Progetto "Donne in Sanità"',
    excerpt: 'Lanciata la nuova iniziativa per valorizzare il ruolo delle donne nel settore sanitario.',
    date: '15 Dicembre 2025',
    location: 'Roma',
    category: 'Progetto',
    image: '/news-2.jpg',
  },
  {
    id: 3,
    title: 'Screening Posturale Gratuito',
    excerpt: 'Nuova campagna di prevenzione con screening posturali per gli associati Confimea.',
    date: '10 Dicembre 2025',
    location: 'Lazio',
    category: 'Prevenzione',
    image: '/news-3.jpg',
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
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function NewsSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <span className="inline-block px-4 py-2 bg-healthcare/10 text-healthcare rounded-full text-sm font-medium mb-4">
              News & Eventi
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">
              Ultime Novità
            </h2>
          </div>
          <Button
            asChild
            variant="outline"
            className="mt-4 md:mt-0 border-navy text-navy hover:bg-navy hover:text-white transition-all duration-300"
          >
            <Link to="/eventi">
              Vedi Tutti
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>

        {/* News Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {news.map((item) => (
            <motion.article
              key={item.id}
              variants={cardVariants}
              className="group"
            >
              <Link to={`/eventi/${item.id}`} className="block h-full">
                <div className="h-full bg-white rounded-2xl shadow-card overflow-hidden transition-all duration-300 group-hover:shadow-card-hover group-hover:-translate-y-1 border border-gray-100">
                  {/* Image Placeholder */}
                  <div className="relative h-48 bg-gradient-to-br from-navy/10 to-healthcare/10 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 bg-white/50 rounded-full flex items-center justify-center">
                        <Calendar className="w-10 h-10 text-navy/40" />
                      </div>
                    </div>
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-healthcare text-white text-xs font-medium rounded-full">
                        {item.category}
                      </span>
                    </div>
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/10 transition-colors duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {item.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {item.location}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-navy mb-2 group-hover:text-healthcare transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-4">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center text-healthcare font-medium text-sm">
                      <span>Leggi tutto</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
