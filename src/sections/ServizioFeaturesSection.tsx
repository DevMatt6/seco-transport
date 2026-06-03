import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import type { LucideIcon } from 'lucide-react';

export interface FeatureGroup {
  titolo: string;
  icon: LucideIcon;
  voci: string[];
}

interface ServizioFeaturesSectionProps {
  groups: FeatureGroup[];
  notaFinale?: string;
}

export function ServizioFeaturesSection({ groups, notaFinale }: ServizioFeaturesSectionProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#f47820] font-bold uppercase text-sm tracking-widest mb-2">
            Nel dettaglio
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1a3a6b]">
            Cosa include il servizio
          </h2>
        </motion.div>

        {/* Feature groups grid */}
        <div className={`grid grid-cols-1 ${
          groups.length === 2 ? 'md:grid-cols-2' :
          groups.length === 3 ? 'md:grid-cols-2 lg:grid-cols-3' :
          'md:grid-cols-2'
        } gap-8`}>
          {groups.map((group, gi) => (
            <motion.div
              key={group.titolo}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-[#f47820]/30 hover:shadow-md transition-all"
            >
              {/* Group header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#f47820] rounded-xl flex items-center justify-center shrink-0">
                  <group.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-[#1a3a6b] font-bold text-lg leading-snug">{group.titolo}</h3>
              </div>

              {/* Voci */}
              <ul className="flex flex-col gap-3">
                {group.voci.map((voce) => (
                  <li key={voce} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f47820] shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm leading-relaxed">{voce}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Nota finale opzionale */}
        {notaFinale && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: groups.length * 0.1 }}
            className="mt-10 p-6 bg-[#1a3a6b]/5 border border-[#1a3a6b]/10 rounded-2xl text-center"
          >
            <p className="text-[#1a3a6b] text-sm font-medium">{notaFinale}</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
