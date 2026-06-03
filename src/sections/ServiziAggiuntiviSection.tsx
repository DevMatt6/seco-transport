import { motion } from "framer-motion";
import { ShieldAlert, Leaf, ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const servizi = [
	{
		icon: ShieldAlert,
		title: "Disinfestazione, Derattizzazione & Sanificazione",
		description:
			"Interventi professionali di disinfestazione, derattizzazione e sanificazione per ambienti civili e industriali. Sicurezza igienica certificata.",
		color: "bg-orange-100 text-[#f47820]",
	},
	{
		icon: Leaf,
		title: "Manutenzione Aree Verdi",
		description:
			"Cura e manutenzione di parchi, giardini e aree verdi aziendali. Taglio, potatura, trattamenti fitosanitari e gestione del verde urbano.",
		color: "bg-green-100 text-green-600",
	},
	{
		icon: ShieldCheck,
		title: "Sicurezza & Guardiania",
		description:
			"Servizi di vigilanza e guardiania per siti industriali, cantieri, eventi e strutture private. Personale qualificato e protocolli certificati.",
		color: "bg-blue-100 text-[#1a3a6b]",
	},
];

export function ServiziAggiuntiviSection() {
	const { ref, isVisible } = useScrollAnimation<HTMLElement>();

	return (
		<section ref={ref} className="py-20 ">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={isVisible ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.6 }}
					className="text-center mb-14"
				>
					<span className="inline-block text-[#f47820] font-bold uppercase text-sm tracking-widest mb-3">
						Servizi Complementari
					</span>
					<h2 className="text-3xl sm:text-4xl font-black text-[#1a3a6b] mb-4">
						Oltre il trasporto
					</h2>
					<p className="text-gray-500 max-w-xl mx-auto">
						Un ecosistema di servizi integrati per supportare la tua azienda a
						360 gradi.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{servizi.map((s, i) => (
						<motion.div
							key={s.title}
							initial={{ opacity: 0, y: 40 }}
							animate={isVisible ? { opacity: 1, y: 0 } : {}}
							transition={{ duration: 0.5, delay: i * 0.15 }}
							className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
						>
							<div
								className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center mb-5`}
							>
								<s.icon className="w-7 h-7" />
							</div>
							<h3 className="text-[#1a3a6b] font-bold text-lg mb-3">
								{s.title}
							</h3>
							<p className="text-gray-500 text-sm leading-relaxed">
								{s.description}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
