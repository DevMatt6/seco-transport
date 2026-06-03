import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";

const servizi = [
	{
		title: "Trasporti Nazionali & Internazionali",
		href: "/servizi/trasporti",
		image: "/hero-seco.jpg",
	},
	{
		title: "Logistica & Facchinaggio",
		href: "/servizi/logistica",
		image: "/img/service/logistic.jpg",
	},
	{
		title: "Traslochi Completi",
		href: "/servizi/traslochi",
		image: "/img/service/traslochi.jpg",
	},
	{
		title: "Corriere & Servizio Consegne",
		href: "/servizi/corriere",
		image: "/img/service/consegne.jpg",
	},
	{
		title: "Gestione Magazzini",
		href: "/servizi/magazzini",
		image: "/img/service/magazzini.jpg",
	},
];

export function ServiziOverviewSection() {
	const { ref, isVisible } = useScrollAnimation<HTMLElement>();
	const [emblaRef, emblaApi] = useEmblaCarousel({
		loop: true,
		align: "start",
		slidesToScroll: 1,
	});

	const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
	const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

	return (
		<section ref={ref} className="py-20 lg:py-28 bg-gray-50 overflow-hidden">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={isVisible ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.6 }}
					className="flex items-end justify-between mb-10"
				>
					<div>
						<span className="inline-block text-[#f47820] font-bold uppercase text-sm tracking-widest mb-3">
							I Nostri Servizi
						</span>
						<h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a3a6b]">
							Soluzioni complete per il tuo business
						</h2>
					</div>

					{/* Frecce navigazione */}
					<div className="hidden md:flex items-center gap-2">
						<button
							onClick={scrollPrev}
							className="w-11 h-11 rounded-full border-2 border-[#1a3a6b]/20 flex items-center justify-center text-[#1a3a6b] hover:bg-[#1a3a6b] hover:text-white hover:border-[#1a3a6b] transition-all duration-200"
							aria-label="Precedente"
						>
							<ChevronLeft className="w-5 h-5" />
						</button>
						<button
							onClick={scrollNext}
							className="w-11 h-11 rounded-full border-2 border-[#1a3a6b]/20 flex items-center justify-center text-[#1a3a6b] hover:bg-[#1a3a6b] hover:text-white hover:border-[#1a3a6b] transition-all duration-200"
							aria-label="Successivo"
						>
							<ChevronRight className="w-5 h-5" />
						</button>
					</div>
				</motion.div>

				{/* Carosello */}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					animate={isVisible ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.6, delay: 0.15 }}
				>
					<div ref={emblaRef} className="overflow-hidden">
						<div className="flex -ml-3">
							{servizi.map((s) => (
								<div
									key={s.href}
									className="min-w-0 flex-[0_0_100%] pl-3 sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
								>
									<Link
										to={s.href}
										className="group block relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md"
									>
										{/* Immagine / placeholder */}
										<img
											src={s.image}
											alt={s.title}
											className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
											onError={(e) => {
												(e.currentTarget as HTMLImageElement).src =
													"https://placehold.co/800x600/1a3a6b/ffffff?text=Se.co.+Transport";
											}}
										/>

										{/* Overlay arancione — sparisce in hover */}
										<div className="absolute inset-0 bg-[#f47820]/60 transition-opacity duration-400 group-hover:opacity-0" />

										{/* Overlay scuro fisso per leggibilità titolo */}
										<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

										{/* Titolo */}
										<div className="absolute bottom-0 left-0 right-0 p-5">
											<h3 className="text-white font-bold text-lg leading-snug">
												{s.title}
											</h3>
										</div>
									</Link>
								</div>
							))}
						</div>
					</div>

					{/* Frecce mobile */}
					<div className="flex md:hidden items-center justify-center gap-3 mt-6">
						<button
							onClick={scrollPrev}
							className="w-11 h-11 rounded-full border-2 border-[#1a3a6b]/20 flex items-center justify-center text-[#1a3a6b] hover:bg-[#1a3a6b] hover:text-white transition-all"
							aria-label="Precedente"
						>
							<ChevronLeft className="w-5 h-5" />
						</button>
						<button
							onClick={scrollNext}
							className="w-11 h-11 rounded-full border-2 border-[#1a3a6b]/20 flex items-center justify-center text-[#1a3a6b] hover:bg-[#1a3a6b] hover:text-white transition-all"
							aria-label="Successivo"
						>
							<ChevronRight className="w-5 h-5" />
						</button>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
