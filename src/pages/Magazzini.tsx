import { Warehouse, ClipboardList, ShieldCheck, BarChart3 } from 'lucide-react';
import { ServizioPageHeader } from '@/sections/ServizioPageHeader';
import { ServizioIntroSection } from '@/sections/ServizioIntroSection';
import { ServizioFeaturesSection } from '@/sections/ServizioFeaturesSection';
import { CTABannerSection } from '@/sections/CTABannerSection';

const featureGroups = [
  {
    titolo: 'Spazi & stoccaggio',
    icon: Warehouse,
    voci: [
      'Spazi magazzino flessibili in affitto',
      'Stoccaggio a breve e lungo termine',
      'Aree dedicate per merci voluminose e pallet',
      'Accesso su prenotazione e orari estesi',
    ],
  },
  {
    titolo: 'Gestione stock & ordini',
    icon: ClipboardList,
    voci: [
      'Gestione dello stock e inventario in tempo reale',
      'Preparazione ordini (picking & packing)',
      'Etichettatura e controllo qualità in uscita',
      'Gestione resi e logistica inversa',
    ],
  },
  {
    titolo: 'Sicurezza & struttura',
    icon: ShieldCheck,
    voci: [
      'Magazzini videosorvegliati 24/7',
      'Sistemi antincendio e anti-intrusione certificati',
      'Accesso controllato con badge',
      'Copertura assicurativa delle merci in custodia',
    ],
  },
  {
    titolo: 'Distribuzione & reporting',
    icon: BarChart3,
    voci: [
      'Distribuzione integrata con la logistica Se.co.',
      'Reportistica e rendicontazione periodica',
      'Integrazione con sistemi gestionali WMS/ERP',
      'Tariffe mensili trasparenti senza costi nascosti',
    ],
  },
];

export function Magazzini() {
  return (
    <main>
      <ServizioPageHeader
        categoria="Magazzini"
        titolo="Gestione Magazzini"
      />
      <ServizioIntroSection
        titolo="Spazi sicuri, gestione integrata"
        descrizione="Mettiamo a disposizione spazi magazzino moderni e sicuri con servizi di gestione dello stock integrati. Una soluzione completa per chi cerca flessibilità, organizzazione e affidabilità nella distribuzione. Ideale sia per PMI che per grandi realtà aziendali."
        immagine="/img/service/magazzini.jpg"
        altImmagine="Magazzino con scaffalature - Se.co. Transport"
      />
      <ServizioFeaturesSection
        groups={featureGroups}
        notaFinale="Offriamo soluzioni personalizzate sia per PMI che per grandi aziende. Contattaci per visitare gli spazi e ricevere un preventivo."
      />
      <CTABannerSection />
    </main>
  );
}
