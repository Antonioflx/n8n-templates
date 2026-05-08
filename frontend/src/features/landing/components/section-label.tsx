import { cn } from '@/lib/utils'
import type * as React from 'react'

interface SectionLabelProps {
	children: React.ReactNode
	className?: string
}

export function SectionLabel({ children, className }: SectionLabelProps) {
	return (
		<p className={cn('mb-3 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-accent', className)}>
			{'// '}{children}
		</p>
	)
}
