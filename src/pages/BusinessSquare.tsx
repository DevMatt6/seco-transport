import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  Building2,
  Handshake,
  ArrowRight,
  CheckCircle2,
  Store,
  Phone,
  Volume2,
  VolumeX,
  TrendingUp,
  Mail,
  MapPin,
  ShieldCheck
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const features = [
  {
    icon: Store,
    title: 'Vetrina Digitale',
    description: 'Un profilo aziendale strutturato per aumentare la tua visibilità nella rete Confimea.',
    color: 'bg-brand-pink',
  },
  {
    icon: Building2,
    title: 'Partnership Poste Italiane',
    description: 'Accesso privilegiato ai servizi finanziari e al marketplace "Sconti Poste" (oltre 20 milioni di utenti).',
    color: 'bg-brand-blue',
  },
  {
    icon: Handshake,
    title: 'Networking Certificato',
    description: 'Connettiti con partner sanitari e fornitori geolocalizzati, garantiti dalla certificazione Confimea.',
    color: 'bg-brand-yellow/30',
  },
  {
    icon: TrendingUp,
    title: 'Strumenti di Crescita',
    description: 'Dashboard analytics per monitorare le performance e programmi di cashback per fidelizzare i tuoi pazienti/clienti.',
    color: 'bg-healthcare/10',
  },
];

const steps = [
  {
    number: '1',
    title: 'Richiedi l\'accesso',
    description: 'Compila il form dedicato con i dati della tua azienda associata.',
  },
  {
    number: '2',
    title: 'Verifica in 24h',
    description: 'Il nostro team convaliderà la tua iscrizione a Confimea Sanità per garantirti i vantaggi esclusivi.',
  },
  {
    number: '3',
    title: 'Entra nel Network',
    description: 'Ricevi le tue credenziali "Manager" e inizia a configurare i tuoi servizi e il tuo negozio online.',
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

export function BusinessSquare() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const { ref: featuresRef, isVisible: featuresVisible } = useScrollAnimation<HTMLElement>();
  const { ref: benefitsRef, isVisible: benefitsVisible } = useScrollAnimation<HTMLElement>();
  const { ref: stepsRef, isVisible: stepsVisible } = useScrollAnimation<HTMLElement>();

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
        // Automatically unmute when clicking "Guarda il Video"
        videoRef.current.muted = false;
        setIsMuted(false);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleAudio = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <main className="min-h-screen">
      {/* Hero with Video */}
      <section className="relative min-h-[450px] sm:min-h-[80vh] flex items-center overflow-hidden bg-navy">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            className="w-full h-full object-contain sm:object-cover sm:object-center"
            src="/Confimea_Business_Square2.mp4"
            muted={isMuted}
            loop
            playsInline
          />
          <motion.div
            initial={false}
            animate={{
              opacity: isPlaying ? 0.3 : 1,
              background: isPlaying
                ? 'radial-gradient(circle, transparent 0%, rgba(10, 25, 47, 0.4) 100%)'
                : 'linear-gradient(to right, rgba(10, 25, 47, 0.9) 0%, rgba(10, 25, 47, 0.7) 50%, rgba(10, 25, 47, 0.5) 100%)'
            }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pointer-events-none">
          <motion.div
            animate={{
              opacity: isPlaying ? 0 : 1,
              y: isPlaying ? 20 : 0,
              filter: isPlaying ? 'blur(10px)' : 'blur(0px)'
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className={`grid lg:grid-cols-2 gap-12 items-center ${isPlaying ? 'pointer-events-none' : 'pointer-events-auto'}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-white/10 text-white rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
                Progetto Esclusivo
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Confimea<br />
                <span className="text-brand-yellow">Business Square</span>
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Il salotto digitale esclusivo per le imprese associate.
                Un marketplace B2B e B2C per far crescere il tuo business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-brand-yellow text-navy hover:bg-brand-yellow/90 transition-all duration-300 hover:scale-105 group"
                  onClick={toggleVideo}
                >
                  <Play className="mr-2 w-5 h-5" />
                  Guarda il Video
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-md transition-all duration-300"
                >
                  <a href="https://extraconomy.com/confimeasanita"
                  target="_blank"
                  rel="noopener noreferrer">
                    Scopri di Più
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-md transition-all duration-300"
                  onClick={toggleAudio}
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="mr-2 w-5 h-5" />
                      Attiva Audio
                    </>
                  ) : (
                    <>
                      <Volume2 className="mr-2 w-5 h-5" />
                      Disattiva Audio
                    </>
                  )}
                </Button>
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-brand-yellow mb-2">20%</div>
                    <div className="text-white/80 text-sm">Sconto Medio</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-brand-yellow mb-2">B2B</div>
                    <div className="text-white/80 text-sm">+ B2C</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-brand-yellow mb-2">100%</div>
                    <div className="text-white/80 text-sm">Imprese Verificate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-brand-yellow mb-2">Poste</div>
                    <div className="text-white/80 text-sm">Partner Ufficiale</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Video Control Button (Visible when playing) */}
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-auto"
          >
            <Button
              size="lg"
              className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 group border border-white/10"
              onClick={toggleVideo}
            >
              <Pause className="mr-2 w-5 h-5" />
              Interrompi Video
            </Button>
          </motion.div>
        )}
      </section>

      {/* New Content Section */}
      <section ref={featuresRef} id="come-funziona" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={featuresVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-brand-pink text-navy rounded-full text-sm font-medium mb-4">
              Perchè Business Square?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Digitalizza la tua Azienda con Business Square
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Non è solo una piattaforma, è il tuo nuovo hub operativo.
              Abbiamo creato un ecosistema dove la tua azienda può crescere, connettersi e vendere.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={featuresVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group"
              >
                <div className={`${feature.color} rounded-2xl p-8 h-full transition-all duration-300 group-hover:shadow-card-hover group-hover:-translate-y-1`}>
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                    <feature.icon className="w-7 h-7 text-navy" />
                  </div>
                  <h3 className="text-xl font-semibold text-navy mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vantaggio Esclusivo Section */}
      <section ref={benefitsRef} className="py-20 bg-healthcare/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={benefitsVisible ? { opacity: 1, scale: 1 } : {}}
            className="bg-navy rounded-[2rem] p-10 lg:p-16 border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 text-white/5">
              <ShieldCheck className="w-64 h-64" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-yellow mb-8">
                Vantaggio Esclusivo Associati Confimea Sanità
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-12">
                Grazie agli accordi nazionali, i nostri associati godono di condizioni economiche agevolate
                e di un canale di assistenza prioritario per l'attivazione del profilo Manager.
              </p>

              <div className="flex flex-wrap justify-center gap-6">
                <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                  <span className="text-white font-medium">Condizioni Agevolate</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                  <span className="text-white font-medium">Assistenza Prioritaria</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                  <span className="text-white font-medium">Supporto Nazionale</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Steps Section */}
      <section ref={stepsRef} className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={stepsVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-brand-yellow/30 text-navy rounded-full text-sm font-medium mb-4">
              Come Iniziare
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              3 Semplici Step
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={stepsVisible ? 'visible' : 'hidden'}
            className="grid md:grid-cols-3 gap-8"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={itemVariants}
                className="relative"
              >
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-healthcare to-healthcare/20" />
                )}
                <div className="text-center">
                  <div className="w-24 h-24 bg-healthcare rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-4xl font-bold text-white">{step.number}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-navy mb-3">{step.title}</h3>
                  <p className="text-gray-600 px-4">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 gradient-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Pronti a far crescere il tuo business?
              </h2>
              <p className="text-xl text-gray-300 mb-10">
                Unisciti a Confimea Business Square e scopri un nuovo modo di fare commercio.
              </p>

              <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="bg-brand-yellow text-navy hover:bg-brand-yellow/90 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                  >
                    ATTIVA ORA IL TUO PROFILO MANAGER
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none rounded-2xl max-h-[90vh] flex flex-col focus:outline-none">
                  <div className="bg-white p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1 outline-none">
                    <DialogHeader className="mb-8">
                      <DialogTitle className="text-3xl font-bold text-[#006837] text-center">
                        Richiedi l'accesso Manager
                      </DialogTitle>
                      <DialogDescription className="text-center text-navy/70 text-lg leading-snug">
                        Compila il form e in 24 ore riceverai l'attivazione del tuo account come Manager nella piattaforma.
                      </DialogDescription>
                    </DialogHeader>

                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsFormOpen(false); }}>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nome completo</Label>
                          <Input id="name" placeholder="Nome completo" className="h-12 bg-gray-50 border-gray-100" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" placeholder="Email" className="h-12 bg-gray-50 border-gray-100" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="password">Password</Label>
                          <Input id="password" type="password" placeholder="Crea una password sicura" className="h-12 bg-gray-50 border-gray-100" required />
                          <p className="text-xs text-gray-400">La password deve contenere almeno 8 caratteri.</p>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="voucher">Voucher</Label>
                          <Input id="voucher" placeholder="Codice voucher" className="h-12 bg-gray-50 border-gray-100" />
                          <p className="text-xs text-gray-400">Se hai un buono di pagamento, inseriscilo qui.</p>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <span className="text-sm font-medium text-navy/80">Utente referente</span>
                          <div className="flex items-center gap-2 bg-[#E6F4EA] text-[#006837] px-3 py-1 rounded-full text-sm font-semibold border border-[#006837]/10">
                            <CheckCircle2 className="w-4 h-4" />
                            Confimea Sanità
                          </div>
                        </div>

                        <div className="flex items-start gap-3 pt-2">
                          <Checkbox id="terms" required className="mt-1 shadow-none" />
                          <div className="grid gap-1.5 leading-none">
                            <Label htmlFor="terms" className="text-sm text-gray-500 font-normal leading-relaxed">
                              Accetto i <span className="text-[#006837] font-medium underline">Termini e Condizioni</span> e la <span className="text-[#006837] font-medium underline">Privacy Policy</span> di Extraconomy e Confimea Sanità.
                            </Label>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 space-y-4">
                        <Button type="submit" className="w-full h-14 bg-[#22C55E] hover:bg-[#1BA850] text-white text-lg font-bold rounded-xl shadow-lg shadow-green-200 transition-all duration-300">
                          Invia richiesta di attivazione
                        </Button>
                        <button type="button" className="w-full text-healthcare font-medium flex items-center justify-center gap-2 text-sm">
                          Ricontrolla ReCaptcha <CheckCircle2 className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
            >
              <h3 className="text-xl font-semibold text-white mb-8 border-b border-white/10 pb-4">
                Contatti e Supporto Dedicato
              </h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-gray-300 group">
                  <div className="w-12 h-12 bg-brand-yellow rounded-xl flex items-center justify-center text-navy group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50 mb-1">Telefono</div>
                    <a href="tel:+393478928030" className="text-lg font-medium text-white hover:text-brand-yellow transition-colors">
                      +39 347 8928030
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-300 group">
                  <div className="w-12 h-12 bg-healthcare rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50 mb-1">Email</div>
                    <a href="mailto:segreteria@confimeasanita.org" className="text-lg font-medium text-white hover:text-healthcare transition-colors">
                      segreteria@confimeasanita.org
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-300 group">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-navy group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50 mb-1">Sede</div>
                    <div className="text-lg font-medium text-white">
                      Via Ippolito Nievo, 61 - Roma
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
