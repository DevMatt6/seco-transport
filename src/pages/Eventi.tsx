import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  Filter,
  Play
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const events = [
  {
    id: 1,
    title: 'Conferenza "Sanità, prevenzione e territorio"',
    description: 'Un importante appuntamento per discutere del futuro della sanità territoriale e delle sfide del settore.',
    date: '29 Gennaio 2026',
    time: '09:00 - 17:00',
    location: 'Viterbo, Palazzo dei Papi',
    category: 'Conferenza',
    type: 'upcoming',
  },
  {
    id: 2,
    title: 'Aperitivo di Networking Rete Socio-Sanitaria',
    description: 'Incontro informale per professionisti e imprese del settore sanitario.',
    date: '15 Dicembre 2025',
    time: '18:30 - 21:00',
    location: 'Roma, Hotel Nazionale',
    category: 'Networking',
    type: 'upcoming',
  },
  {
    id: 3,
    title: 'Screening Posturale Gratuito',
    description: 'Campagna di prevenzione con screening posturali per gli associati Confimea.',
    date: '10 Dicembre 2025',
    time: '10:00 - 16:00',
    location: 'Sedi territoriali Lazio',
    category: 'Prevenzione',
    type: 'upcoming',
  },
  {
    id: 4,
    title: 'Web 3, Tecnologie & Società 5.0',
    description: 'Convegno su tecnologie emergenti e loro impatto sulla sanità.',
    date: 'Aprile 2023',
    time: '09:00 - 18:00',
    location: 'Salerno',
    category: 'Convegno',
    type: 'past',
  },
  {
    id: 5,
    title: 'Presentazione Progetto Donne in Sanità',
    description: 'Lancio della nuova iniziativa per valorizzare il ruolo delle donne nel settore.',
    date: 'Marzo 2023',
    time: '15:00 - 18:00',
    location: 'Roma, Sede Confimea',
    category: 'Progetto',
    type: 'past',
  },
];

const videos = [
  {
    id: 1,
    title: 'Alessia Costarelli - Presidente Confimea Sanità Lazio',
    description: 'Intervista durante il convegno "Web 3, Tecnologie & Società 5.0" a Salerno.',
    youtubeId: 'azVRNgANf_o',
    speaker: 'Alessia Costarelli',
  },
  {
    id: 2,
    title: 'Sandro Rosiglioni - Vice Presidente Nazionale',
    description: 'Il ruolo di Confimea Sanità nel sistema imprenditoriale sanitario.',
    youtubeId: 'EXsOyHWNHfc',
    speaker: 'Sandro Rosiglioni',
  },
  {
    id: 3,
    title: 'Confimea: Una nuova cultura d\'impresa',
    description: 'Presentazione del progetto su salute e sostenibilità.',
    youtubeId: 'BCqz4zbYSm0',
    speaker: 'Confimea Imprese',
  },
];

const categories = ['Tutti', 'Conferenza', 'Networking', 'Prevenzione', 'Progetto', 'Convegno'];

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

export function Eventi() {
  const [activeCategory, setActiveCategory] = useState('Tutti');
  const [playingVideoId, setPlayingVideoId] = useState<number | null>(null);
  const { ref: eventsRef, isVisible: eventsVisible } = useScrollAnimation<HTMLElement>();
  const { ref: videosRef, isVisible: videosVisible } = useScrollAnimation<HTMLElement>();

  const filteredEvents = events.filter(
    (event) => activeCategory === 'Tutti' || event.category === activeCategory
  );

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
              Eventi & News
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Eventi e Attività
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Scopri i prossimi appuntamenti e rivivi i momenti più importanti
              della nostra attività.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section ref={eventsRef} className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={eventsVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <span className="inline-block px-4 py-2 bg-healthcare/10 text-healthcare rounded-full text-sm font-medium mb-4">
                  Calendario Eventi
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-navy">
                  Prossimi Appuntamenti
                </h2>
              </div>

              {/* Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="w-5 h-5 text-gray-400" />
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                      ? 'bg-navy text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={eventsVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredEvents.map((event) => (
              <motion.article
                key={event.id}
                variants={itemVariants}
                className="group bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${event.type === 'upcoming'
                      ? 'bg-healthcare/10 text-healthcare'
                      : 'bg-gray-100 text-gray-600'
                      }`}>
                      {event.type === 'upcoming' ? 'In Programma' : 'Passato'}
                    </span>
                    <span className="px-3 py-1 bg-navy/10 text-navy rounded-full text-xs font-medium">
                      {event.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-navy mb-2 group-hover:text-healthcare transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-healthcare" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-healthcare" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-healthcare" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>

                {event.type === 'upcoming' && (
                  <div className="px-6 pb-6">
                    <Button
                      variant="outline"
                      className="w-full border-healthcare text-healthcare hover:bg-healthcare hover:text-white transition-all duration-300 group/btn"
                    >
                      Partecipa
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                )}
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Videos Section */}
      <section ref={videosRef} className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={videosVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-navy/10 text-navy rounded-full text-sm font-medium mb-4">
              Video
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Interviste e Convegni
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Rivivi i momenti più importanti attraverso le nostre video interviste.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={videosVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {videos.map((video) => (
              <motion.div
                key={video.id}
                variants={itemVariants}
                className="group"
              >
                <div className="block">
                  <div className="relative aspect-video bg-navy/10 rounded-xl overflow-hidden mb-4">
                    {playingVideoId === video.id ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                        title={video.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div
                        className="relative w-full h-full cursor-pointer"
                        onClick={() => setPlayingVideoId(video.id)}
                      >
                        <img
                          src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/20 transition-colors flex items-center justify-center">
                          <div className="w-16 h-16 bg-healthcare rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="w-6 h-6 text-white ml-1" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-navy mb-1">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{video.speaker}</p>
                  <p className="text-sm text-gray-500 line-clamp-2">{video.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
