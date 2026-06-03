import { Truck, Globe, FileText, ShieldCheck } from "lucide-react";
import { ServizioPageHeader } from "@/sections/ServizioPageHeader";
import { ServizioIntroSection } from "@/sections/ServizioIntroSection";
import { ServizioFeaturesSection } from "@/sections/ServizioFeaturesSection";
import { CTABannerSection } from "@/sections/CTABannerSection";

const featureGroups = [
	{
		titolo: "Trasporto su strada",
		icon: Truck,
		voci: [
			"Trasporti nazionali su tutto il territorio italiano",
			"Carichi completi (FTL) e carichi parziali (LTL)",
			"Consegne urgenti e programmate",
			"Flotta di veicoli moderni e certificati",
		],
	},
	{
		titolo: "Spedizioni internazionali",
		icon: Globe,
		voci: [
			"Copertura verso i principali mercati europei",
			"Spedizioni extra-UE con supporto doganale",
			"Gestione documentazione di trasporto internazionale",
			"Coordinamento con partner logistici esteri",
		],
	},
	{
		titolo: "Tracciabilità & documentazione",
		icon: FileText,
		voci: [
			"Tracciabilità in tempo reale delle spedizioni",
			"Prova di consegna digitale (POD)",
			"Gestione CMR e documenti doganali",
			"Reportistica periodica personalizzata",
		],
	},
	{
		titolo: "Sicurezza & assicurazione",
		icon: ShieldCheck,
		voci: [
			"Assicurazione merci inclusa",
			"Autisti qualificati e formati",
			"Veicoli con GPS e sistemi di sicurezza",
			"Rispetto delle normative ADR per merci pericolose",
		],
	},
];

export function Trasporti() {
	return (
		<main>
			<ServizioPageHeader
				categoria="Trasporti"
				titolo="Trasporti Nazionali & Internazionali"
			/>
			<ServizioIntroSection
				titolo="Il partner giusto per ogni spedizione"
				descrizione="Gestiamo il trasporto delle tue merci in tutta Italia e verso i principali mercati europei e mondiali. Puntualità, sicurezza e tracciabilità in ogni spedizione, dal ritiro alla consegna finale. Ogni viaggio è pianificato con cura, con flotta certificata e autisti qualificati."
				immagine="/hero-seco.jpg"
				altImmagine="Camion in autostrada - Trasporti Se.co. Transport"
			/>
			<ServizioFeaturesSection
				groups={featureGroups}
				notaFinale="Ogni spedizione è coperta da assicurazione e monitorata in tempo reale. Contattaci per un preventivo su misura."
			/>
			<CTABannerSection />
		</main>
	);
}
