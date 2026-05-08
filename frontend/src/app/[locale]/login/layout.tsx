import { BackgroundEffects } from '@/shared/components/ui/display/blurs'
import { MainHeader } from '@/shared/layouts/main-header'

export default function LoginLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="relative flex min-h-screen flex-col overflow-hidden bg-bg">
			<BackgroundEffects />

			<MainHeader />

			<main className="relative z-10 flex flex-1 items-center justify-center px-6 pb-8">
				{children}
			</main>
		</div>
	)
}
