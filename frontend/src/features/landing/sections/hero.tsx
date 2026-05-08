import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/shared/components/ui/actions/button'

const stats = [
	{ label: 'Templates', value: '12+' },
	{ label: 'Downloads', value: '500+' },
	{ label: 'Categorias', value: '8' },
	{ label: 'Open Source', value: '✓' },
]

export function HeroSection() {
	return (
		<section className="pb-24 pt-20">
			{/* Pill tag */}
			<div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent3/20 bg-accent3/8 px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.05em] text-accent3">
				<span className="size-1.5 animate-pulse rounded-full bg-accent3" />
				PORTFOLIO · N8N TEMPLATES · AUTOMAÇÃO
			</div>

			{/* Headline */}
			<h1 className="mb-5 max-w-4xl text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
				Workflows prontos para{' '}
				<span className="bg-linear-to-r from-accent via-accent2 to-accent3 bg-clip-text text-transparent">
					automatizar tudo
				</span>
			</h1>

			{/* Subtitle */}
			<p className="mb-10 max-w-[580px] text-[1.05rem] leading-relaxed text-muted-foreground">
				Templates profissionais de N8N para você não começar do zero. Baixe, importe e customize em minutos.
			</p>

			{/* CTAs */}
			<div className="mb-14 flex flex-wrap gap-3">
				<Button variant="gradient" size="lg" asChild>
					<Link href="#templates">
						Ver Templates
						<ArrowRight size={16} />
					</Link>
				</Button>
				<Button variant="outline" size="lg" asChild>
					<Link href="#n8n">O que é N8N?</Link>
				</Button>
			</div>

			{/* Stats */}
			<div className="flex flex-wrap gap-10">
				{stats.map(({ label, value }) => (
					<div key={label} className="font-mono">
						<span className="mb-1 block text-[0.6rem] uppercase tracking-[0.1em] text-accent3">
							{label}
						</span>
						<span className="text-sm text-foreground">{value}</span>
					</div>
				))}
			</div>
		</section>
	)
}
