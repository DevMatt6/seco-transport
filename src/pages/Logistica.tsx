import { Package, Forklift, RotateCcw, Users } from 'lucide-react';
import { ServizioPageHeader } from '@/sections/ServizioPageHeader';
import { ServizioIntroSection } from '@/sections/ServizioIntroSection';
import { ServizioFeaturesSection } from '@/sections/ServizioFeaturesSection';
import { CTABannerSection } from '@/sections/CTABannerSection';

const featureGroups = [
  {
    titolo: 'Movimentazione merci',
    icon: Forklift,
    voci: [
      'Carico e scarico di automezzi e container',
      'Movimentazione interna con muletti e transpallet',
      'Gestione di bancali, colli e merci sfuse',
      'Operazioni in magazzino e piazzali industriali',
    ],
  },
  {
    titolo: 'Facchinaggio professionale',
    icon: Users,
    voci: [
      'Facchinaggio leggero e pesante',
      'Squadre operative disponibili a chiamata',
      'Supporto per eventi, fiere e allestimenti',
      'Personale qualificato con DPI certificati',
    ],
  },
  {
    titolo: 'Imballaggio & stoccaggio',
    icon: Package,
    voci: [
      'Imballaggio professionale di merci e materiali',
      'Stoccaggio temporaneo e a lungo termine',
      'Etichettatura e catalogazione colli',
      'Gestione di merci fragili e di valore',
    ],
  },
  {
    titolo: 'Logistica inversa',
    icon: RotateCcw,
    voci: [
      'Gestione resi da cliente finale',
      'Ricondizionamento e controllo qualità',
      'Smaltimento o reimmissione in stock',
      'Reportistica resi integrata',
    ],
  },
];

export function Logistica() {
  return (
    <main>
      <ServizioPageHeader
        categoria="Logistica"
        titolo="Logistica & Facchinaggio"
      />
      <ServizioIntroSection
        titolo="Ogni fase operativa, gestita con precisione"
        descrizione="Offriamo soluzioni logistiche complete: dalla movimentazione interna al facchinaggio professionale, gestiamo ogni fase operativa con efficienza e cura. Sia per interventi una tantum che per contratti continuativi, il nostro team è sempre pronto a supportarti."
        immagine="/img/service/logistic.jpg"
        altImmagine="Operatori logistica e facchinaggio - Se.co. Transport"
      />
      <ServizioFeaturesSection
        groups={featureGroups}
        notaFinale="Gestiamo sia interventi una tantum che contratti continuativi. Chiamaci per valutare insieme la soluzione più adatta."
      />
      <CTABannerSection />
    </main>
  );
}
