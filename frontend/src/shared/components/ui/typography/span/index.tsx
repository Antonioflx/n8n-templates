import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const spanVariants = cva('', {
	variants: {
		variant: {
			default: 'font-sans',
			technical: 'font-mono text-[0.65rem] tracking-widest uppercase',
			code: 'font-mono text-sm bg-surface2 px-1.5 py-0.5 rounded-sm',
			label: 'font-mono text-xs tracking-wide',
		},
		size: {
			xs: 'text-xs',
			sm: 'text-sm',
			md: 'text-base',
			lg: 'text-lg',
		},
		muted: {
			true: 'text-muted-foreground',
			false: 'text-text',
		},
		weight: {
			normal: 'font-normal',
			medium: 'font-medium',
			semibold: 'font-semibold',
			bold: 'font-bold',
		},
	},
	defaultVariants: {
		variant: 'default',
		muted: false,
	},
})

export interface SpanProps
	extends HTMLAttributes<HTMLSpanElement>,
		VariantProps<typeof spanVariants> {}

export function Span({
	className,
	variant,
	size,
	muted,
	weight,
	...props
}: SpanProps) {
	return (
		<span
			className={cn(spanVariants({ variant, size, muted, weight }), className)}
			{...props}
		/>
	)
}
