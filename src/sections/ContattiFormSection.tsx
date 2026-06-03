import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const infoContatti = [
  {
    icon: MapPin,
    label: 'Sede Legale',
    value: 'Via Pietro Nenni, 10\n00015 Monterotondo (RM)',
  },
  {
    icon: Phone,
    label: 'Telefono',
    value: '15343711100',
    href: 'tel:+3915343711100',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@secotransport.it',
    href: 'mailto:info@secotransport.it',
  },
  {
    icon: Clock,
    label: 'Orari',
    value: 'Lun–Ven: 08:30 – 18:00\nSab: 09:00 – 13:00',
  },
];

export function ContattiFormSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-[#f47820] font-bold uppercase text-sm tracking-widest mb-3">Siamo qui per te</span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1a3a6b] mb-5">
              Contattaci
            </h2>
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              Hai bisogno di un trasporto, un preventivo o semplicemente di informazioni?
              Compila il form o contattaci direttamente. Ti risponderemo al più presto.
            </p>

            <div className="flex flex-col gap-6">
              {infoContatti.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#f47820]/10 rounded-xl flex items-center justify-center shrink-0">
                    <info.icon className="w-5 h-5 text-[#f47820]" />
                  </div>
                  <div>
                    <div className="text-[#1a3a6b] font-bold text-sm mb-0.5">{info.label}</div>
                    {info.href ? (
                      <a href={info.href} className="text-gray-600 hover:text-[#f47820] transition-colors text-sm whitespace-pre-line">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-gray-600 text-sm whitespace-pre-line">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Info aziendali */}
            <div className="mt-10 p-5 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="text-xs text-gray-500 space-y-1">
                <p><span className="font-semibold text-[#1a3a6b]">Ragione Sociale:</span> Se.co. Transport Srl</p>
                <p><span className="font-semibold text-[#1a3a6b]">P.IVA:</span> 15343711100</p>
                <p><span className="font-semibold text-[#1a3a6b]">ATECO:</span> 52.24.40 — Movimento merci relativo ad altri trasporti terrestri</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <form className="bg-white rounded-3xl border border-gray-200 shadow-lg p-8 flex flex-col gap-5">
              <h3 className="text-[#1a3a6b] font-bold text-xl mb-1">Invia un messaggio</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-[#1a3a6b]">Nome *</label>
                  <input
                    type="text"
                    placeholder="Mario"
                    className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#f47820] focus:ring-1 focus:ring-[#f47820] transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-[#1a3a6b]">Cognome *</label>
                  <input
                    type="text"
                    placeholder="Rossi"
                    className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#f47820] focus:ring-1 focus:ring-[#f47820] transition"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#1a3a6b]">Email *</label>
                <input
                  type="email"
                  placeholder="mario.rossi@email.it"
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#f47820] focus:ring-1 focus:ring-[#f47820] transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#1a3a6b]">Telefono</label>
                <input
                  type="tel"
                  placeholder="+39 000 0000000"
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#f47820] focus:ring-1 focus:ring-[#f47820] transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#1a3a6b]">Servizio di interesse</label>
                <select className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 focus:outline-none focus:border-[#f47820] focus:ring-1 focus:ring-[#f47820] transition">
                  <option value="">Seleziona un servizio</option>
                  <option>Trasporti Nazionali & Internazionali</option>
                  <option>Logistica & Facchinaggio</option>
                  <option>Traslochi Completi</option>
                  <option>Corriere & Servizio Consegne</option>
                  <option>Gestione Magazzini</option>
                  <option>Disinfestazione / Sanificazione</option>
                  <option>Manutenzione Aree Verdi</option>
                  <option>Sicurezza & Guardiania</option>
                  <option>Altro</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#1a3a6b]">Messaggio *</label>
                <textarea
                  rows={4}
                  placeholder="Descrivi la tua richiesta..."
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#f47820] focus:ring-1 focus:ring-[#f47820] transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#f47820] hover:bg-[#d4651a] text-white font-bold py-3.5 rounded-full transition-colors shadow-md"
              >
                Invia Messaggio
              </button>

              <p className="text-xs text-gray-400 text-center">
                I dati saranno trattati nel rispetto del GDPR. Non verranno ceduti a terzi.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
