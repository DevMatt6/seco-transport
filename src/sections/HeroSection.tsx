import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
	return (
		<section className="relative min-h-screen flex items-center overflow-hidden pt-20">
			{/* Background image */}
			<div
				className="absolute inset-0 bg-cover bg-center bg-no-repeat"
				style={{ backgroundImage: "url('/hero-seco.jpg')" }}
			/>

			{/* Dark overlay */}
			<div className="absolute inset-0 bg-gradient-to-r from-[#0d2240]/95 via-[#0d2240]/70 to-transparent" />

			{/* Content */}
			<div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
				<div className="max-w-2xl text-left">
					<motion.div
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="inline-flex items-center gap-2 bg-[#f47820]/20 border border-[#f47820]/40 rounded-full px-4 py-1.5 mb-6"
					>
						<span className="w-2 h-2 rounded-full bg-[#f47820] animate-pulse" />
						<span className="text-[#f47820] text-sm font-semibold">
							Trasporti & Logistica — Monterotondo (RM)
						</span>
					</motion.div>

					<motion.h1
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.1 }}
						className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
					>
						Muoviamo il tuo <span className="text-[#f47820]">business</span>{" "}
						ovunque nel mondo
					</motion.h1>

					<motion.p
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="text-lg text-gray-200 mb-10 leading-relaxed"
					>
						Se.co. Transport Srl offre soluzioni complete di trasporto nazionale
						e internazionale, logistica, facchinaggio, traslochi, corriere e
						gestione magazzini. Professionalità e affidabilità in ogni consegna.
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.3 }}
						className="flex flex-col sm:flex-row gap-4 justify-start"
					>
						<Button
							asChild
							size="lg"
							className="bg-[#f47820] hover:bg-[#d4651a] text-white font-bold rounded-full px-8 shadow-lg transition-all hover:scale-105"
						>
							<Link to="/contatti">
								Richiedi Preventivo
								<ArrowRight className="ml-2 w-5 h-5" />
							</Link>
						</Button>
						<Button
							asChild
							size="lg"
							variant="outline"
							className="border-white text-white bg-transparent hover:bg-white hover:text-[#1a3a6b] rounded-full px-8 transition-all"
						>
							<Link to="/servizi">Scopri i Servizi</Link>
						</Button>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
