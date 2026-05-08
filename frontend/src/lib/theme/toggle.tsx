'use client'

import { Moon, Sun } from 'lucide-react'
import { Button } from '@/shared/components/ui/actions/button'
import { useThemeMounted } from './use-theme'

export function ThemeToggle() {
	const { mounted, resolvedTheme, setTheme } = useThemeMounted()

	if (!mounted) return <div className='size-8' />

	return (
		<Button
			variant='ghost'
			size='icon-sm'
			onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
			aria-label='Alternar tema'
			className='text-muted-foreground hover:text-foreground'
		>
			{resolvedTheme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
		</Button>
	)
}
