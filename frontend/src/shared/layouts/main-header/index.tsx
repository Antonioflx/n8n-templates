import { LanguageToggle } from '@/lib/i18n/toggle'
import { ThemeToggle } from '@/lib/theme/toggle'
import { Logo } from '@/shared/components/ui/logo'

interface MainHeaderProps {
	isAuthenticated?: boolean
}

export function MainHeader({ isAuthenticated = false }: MainHeaderProps) {
	return (
		<header className="relative z-10 flex items-center justify-between px-6 py-4">
			<Logo />
			<div className="flex items-center gap-2">
				<LanguageToggle />
				<ThemeToggle />
				{isAuthenticated && null /* authenticated actions go here */}
			</div>
		</header>
	)
}
