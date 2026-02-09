import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Heart, Leaf } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const floatingShapes = [
  { icon: Building2, color: 'bg-navy/10', position: 'top-20 right-20', delay: 0 },
  { icon: Heart, color: 'bg-healthcare/10', position: 'top-40 right-40', delay: 0.5 },
  { icon: Leaf, color: 'bg-cyan-soft/30', position: 'bottom-32 right-32', delay: 1 },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] gradient-hero overflow-hidden">
      {/* Floating Shapes */}
      {floatingShapes.map((shape, index) => (
        <motion.div
          key={index}
          className={`absolute ${shape.position} hidden lg:block`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: shape.delay + 0.5, duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 3 + index,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`w-20 h-20 rounded-2xl ${shape.color} flex items-center justify-center`}
          >
            <shape.icon className="w-10 h-10 text-navy/40" />
          </motion.div>
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div variants={itemVariants} className="mb-4">
              <span className="inline-block px-4 py-2 bg-navy/10 text-navy rounded-full text-sm font-medium">
                Federazione Nazionale
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy mb-4 leading-tight"
            >
              Confimea Sanità
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-healthcare mb-6"
            >
              Insieme si può
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 mb-4 italic"
            >
              "Solo insieme possiamo raggiungere l'obiettivo"
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              La Federazione di Confimea Imprese che rappresenta e tutela le imprese 
              nel settore della sanità, della salute, del benessere e delle attività correlate.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                asChild
                size="lg"
                className="bg-healthcare hover:bg-healthcare-dark text-white shadow-button transition-all duration-300 hover:scale-105 group"
              >
                <Link to="/servizi">
                  Scopri i Servizi
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-navy text-navy hover:bg-navy hover:text-white transition-all duration-300"
              >
                <Link to="/contatti">Diventa Associato</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main Illustration */}
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8">
                <svg
                  viewBox="0 0 400 300"
                  className="w-full h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Background Elements */}
                  <rect x="20" y="40" width="360" height="220" rx="16" fill="#E8F4F5" />
                  
                  {/* Hospital Building */}
                  <rect x="80" y="80" width="120" height="140" rx="8" fill="#1E285C" />
                  <rect x="95" y="100" width="20" height="20" rx="4" fill="#BFE5E8" />
                  <rect x="125" y="100" width="20" height="20" rx="4" fill="#BFE5E8" />
                  <rect x="155" y="100" width="20" height="20" rx="4" fill="#BFE5E8" />
                  <rect x="95" y="130" width="20" height="20" rx="4" fill="#BFE5E8" />
                  <rect x="125" y="130" width="20" height="20" rx="4" fill="#BFE5E8" />
                  <rect x="155" y="130" width="20" height="20" rx="4" fill="#BFE5E8" />
                  <rect x="125" y="170" width="30" height="50" rx="4" fill="#09A24B" />
                  
                  {/* Cross Symbol */}
                  <circle cx="280" cy="100" r="40" fill="#09A24B" opacity="0.9" />
                  <rect x="265" y="85" width="30" height="10" rx="2" fill="white" />
                  <rect x="275" y="75" width="10" height="30" rx="2" fill="white" />
                  
                  {/* People Icons */}
                  <circle cx="280" cy="200" r="25" fill="#1E285C" />
                  <rect x="260" y="225" width="40" height="35" rx="8" fill="#1E285C" />
                  
                  <circle cx="340" cy="180" r="20" fill="#09A24B" opacity="0.7" />
                  <rect x="325" y="200" width="30" height="28" rx="6" fill="#09A24B" opacity="0.7" />
                  
                  {/* Connection Lines */}
                  <path
                    d="M200 150 Q240 150 260 180"
                    stroke="#09A24B"
                    strokeWidth="3"
                    strokeDasharray="8 4"
                    fill="none"
                  />
                  <path
                    d="M200 150 Q280 120 280 100"
                    stroke="#1E285C"
                    strokeWidth="3"
                    strokeDasharray="8 4"
                    fill="none"
                  />
                  
                  {/* Decorative Dots */}
                  <circle cx="40" cy="60" r="6" fill="#09A24B" opacity="0.5" />
                  <circle cx="360" cy="240" r="8" fill="#1E285C" opacity="0.3" />
                  <circle cx="50" cy="250" r="5" fill="#BFE5E8" />
                </svg>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-healthcare/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-navy/10 rounded-full blur-3xl" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80V40C240 80 480 0 720 0C960 0 1200 80 1440 40V80H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
