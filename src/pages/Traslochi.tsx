import { Home, PackageCheck, Truck, Star } from 'lucide-react';
import { ServizioPageHeader } from '@/sections/ServizioPageHeader';
import { ServizioIntroSection } from '@/sections/ServizioIntroSection';
import { ServizioFeaturesSection } from '@/sections/ServizioFeaturesSection';
import { CTABannerSection } from '@/sections/CTABannerSection';

const featureGroups = [
  {
    titolo: 'Preparazione & imballaggio',
    icon: PackageCheck,
    voci: [
      'Sopralluogo gratuito e preventivo personalizzato',
      'Imballaggio professionale di mobili e oggetti fragili',
      'Fornitura materiali da imballo (scatole, pluriball)',
      'Smontaggio e rimontaggio mobili',
    ],
  },
  {
    titolo: 'Trasporto & consegna',
    icon: Truck,
    voci: [
      'Traslochi residenziali e aziendali',
      'Gestione traslochi in edifici senza ascensore',
      'Trasporto pianoforti, casseforti e oggetti speciali',
      'Consegna e riposizionamento nella nuova sede',
    ],
  },
  {
    titolo: 'Servizi aggiuntivi',
    icon: Star,
    voci: [
      'Stoccaggio temporaneo in magazzino',
      'Smaltimento mobili e oggetti indesiderati',
      'Pulizia post-trasloco',
      'Gestione traslochi internazionali',
    ],
  },
  {
    titolo: 'Traslochi aziendali',
    icon: Home,
    voci: [
      'Trasferimento uffici e sedi aziendali',
      'Smontaggio e rimontaggio postazioni IT',
      'Coordinamento fuori orario per limitare i disagi',
      'Inventario dettagliato prima e dopo il trasloco',
    ],
  },
];

export function Traslochi() {
  return (
    <main>
      <ServizioPageHeader
        categoria="Traslochi"
        titolo="Traslochi Completi"
      />
      <ServizioIntroSection
        titolo="Il tuo trasloco, senza stress"
        descrizione="Organizziamo traslochi residenziali e aziendali in modo completo e senza pensieri: dall’imballaggio al montaggio finale, ogni fase è gestita dal nostro team con professionalità e massima cura per i tuoi beni. Inizia con un sopralluogo gratuito e un preventivo personalizzato."
        immagine="/img/service/traslochi.jpg"
        altImmagine="Trasloco professionale - Se.co. Transport"
      />
      <ServizioFeaturesSection
        groups={featureGroups}
        notaFinale="Ogni trasloco inizia con un sopralluogo gratuito. Richiedi subito un preventivo senza impegno."
      />
      <CTABannerSection />
    </main>
  );
}
