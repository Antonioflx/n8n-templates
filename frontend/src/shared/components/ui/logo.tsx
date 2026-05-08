import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
	className?: string
	size?: 'sm' | 'md' | 'lg'
}

const sizes = {
	sm: { icon: 'h-6 w-6 rounded-lg text-xs', text: 'text-sm' },
	md: { icon: 'h-8 w-8 rounded-[10px] text-base', text: 'text-base' },
	lg: { icon: 'h-12 w-12 rounded-[14px] text-2xl', text: 'text-2xl' },
}

export function Logo({ className, size = 'md' }: LogoProps) {
	const s = sizes[size]

	return (
		<Link
			href='/'
			className={cn('inline-flex items-center gap-2.5 font-sans font-extrabold tracking-tight', className)}
		>
			<div
				className={cn(
					'inline-flex shrink-0 items-center justify-center border border-accent/30 bg-linear-to-br from-accent/20 to-accent2/15',
					s.icon,
				)}
			>
				⚡
			</div>
			<span className={s.text}>
				N8N{' '}
				<span className='bg-linear-to-r from-accent via-accent2 to-accent3 bg-clip-text text-transparent'>
					Templates
				</span>
			</span>
		</Link>
	)
}
