import { AboutN8nSection } from './sections/about-n8n'
import { HeroSection } from './sections/hero'
import { TemplateExampleSection } from './sections/template-example'

export function LandingPage() {
	return (
		<>
			<HeroSection />

			<hr className="h-px border-none bg-linear-to-r from-transparent via-border to-transparent" />

			<AboutN8nSection />

			<hr className="h-px border-none bg-linear-to-r from-transparent via-border to-transparent" />

			<TemplateExampleSection />
		</>
	)
}
