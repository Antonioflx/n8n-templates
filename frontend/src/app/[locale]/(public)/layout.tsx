import { BackgroundEffects } from '@/shared/components/ui/display/blurs'
import Footer from '@/shared/layouts/footer'
import { MainHeader } from '@/shared/layouts/main-header'

export default function PublicLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<div className="relative min-h-screen overflow-x-hidden bg-bg">
			<BackgroundEffects />

			<MainHeader />

			<main className="relative z-10 mx-auto max-w-7xl px-6">{children}</main>

			<Footer />
		</div>
	)
}
