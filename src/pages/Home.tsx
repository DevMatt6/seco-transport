import { HeroSection } from "@/sections/HeroSection";
import { ServiziOverviewSection } from "@/sections/ServiziOverviewSection";
import { ServiziAggiuntiviSection } from "@/sections/ServiziAggiuntiviSection";
import { PercheSceglierciSection } from "@/sections/PercheSceglierciSection";
import { CTABannerSection } from "@/sections/CTABannerSection";

export function Home() {
	return (
		<main>
			<HeroSection />
			<PercheSceglierciSection />
			<ServiziOverviewSection />
			<ServiziAggiuntiviSection />
			<CTABannerSection />
		</main>
	);
}
