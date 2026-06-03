import { Bike, MapPin, Clock, BarChart3 } from 'lucide-react';
import { ServizioPageHeader } from '@/sections/ServizioPageHeader';
import { ServizioIntroSection } from '@/sections/ServizioIntroSection';
import { ServizioFeaturesSection } from '@/sections/ServizioFeaturesSection';
import { CTABannerSection } from '@/sections/CTABannerSection';

const featureGroups = [
  {
    titolo: 'Consegne in Italia',
    icon: MapPin,
    voci: [
      'Consegne espresso in tutta Italia',
      'Servizio last-mile per e-commerce e retail',
      'Ritiro a domicilio o in sede',
      'Consegne su appuntamento e in fasce orarie',
    ],
  },
  {
    titolo: 'Velocità & flessibilità',
    icon: Clock,
    voci: [
      'Consegne Same Day e Next Day disponibili',
      'Servizio sabato e festivi su richiesta',
      'Gestione urgenze e spedizioni prioritarie',
      'Soluzioni dedicate per aziende ad alto volume',
    ],
  },
  {
    titolo: 'Tracciamento & prova consegna',
    icon: Bike,
    voci: [
      'Tracciamento pacchi in tempo reale',
      'Prova di consegna digitale (POD)',
      'Notifiche automatiche al destinatario',
      'Storico spedizioni sempre accessibile',
    ],
  },
  {
    titolo: 'Reportistica & volumi',
    icon: BarChart3,
    voci: [
      'Dashboard dedicata per clienti business',
      'Report mensili su consegne e KPI',
      'Tariffe competitive per accordi a volume',
      'Integrazione con sistemi gestionali e WMS',
    ],
  },
];

export function Corriere() {
  return (
    <main>
      <ServizioPageHeader
        categoria="Corriere"
        titolo="Corriere & Servizio Consegne"
      />
      <ServizioIntroSection
        titolo="Consegne rapide, tracciate e affidabili"
        descrizione="Il nostro servizio di corriere garantisce consegne rapide, sicure e tracciate per privati e aziende in tutta Italia. Dalla piccola spedizione al volume industriale, siamo il tuo partner di fiducia per ogni esigenza di recapito, con soluzioni flessibili e tariffe dedicate."
        immagine="/img/service/consegne.jpg"
        altImmagine="Corriere in bicicletta - Se.co. Transport"
      />
      <ServizioFeaturesSection
        groups={featureGroups}
        notaFinale="Gestiamo accordi personalizzati per e-commerce e aziende con volumi elevati. Contattaci per una tariffa dedicata."
      />
      <CTABannerSection />
    </main>
  );
}
