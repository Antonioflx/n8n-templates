import { SectionLabel } from '../components/section-label'

const features = [
	{
		icon: '🔀',
		title: 'Visual Workflow Builder',
		desc: 'Crie automações arrastando e conectando nós. Sem escrever uma linha de código.',
	},
	{
		icon: '🔌',
		title: '400+ Integrações',
		desc: 'Slack, Google Sheets, WhatsApp, databases, APIs REST — conecte qualquer ferramenta.',
	},
	{
		icon: '🏠',
		title: 'Self-hosted',
		desc: 'Rode na sua infraestrutura. Seus dados ficam no seu controle, sem vendor lock-in.',
	},
]

const comparison = [
	{
		variant: 'bad' as const,
		icon: '🤖',
		title: 'Sem automação',
		sub: 'processo manual e disperso',
		items: [
			'Horas copiando dados entre planilhas',
			'Tarefas repetitivas e propensas a erro humano',
			'Integrações que exigem desenvolvimento custom',
			'Time travado em operação, não em estratégia',
		],
	},
	{
		variant: 'good' as const,
		icon: '⚡',
		title: 'Com N8N',
		sub: 'fluxo automatizado e escalável',
		items: [
			'Workflows rodando 24/7 no piloto automático',
			'Dados sincronizados em tempo real entre sistemas',
			'Qualquer integração em minutos com nós visuais',
			'Time focado em decisões, não em operação',
		],
	},
]

export function AboutN8nSection() {
	return (
		<section id="n8n" className="py-20">
			<SectionLabel>o que é o n8n</SectionLabel>
			<h2 className="mb-4 text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-[1.2] tracking-[-0.02em]">
				N8N — automação sem limites
			</h2>
			<p className="mb-12 max-w-[600px] text-[0.95rem] leading-[1.7] text-muted-foreground">
				N8N é uma plataforma de automação de workflows open-source. Você conecta ferramentas, APIs e
				serviços visualmente — sem código — e cria processos que rodam sozinhos 24 horas por dia.
			</p>

			{/* Feature cards */}
			<div className="mb-14 grid gap-4 sm:grid-cols-3">
				{features.map((f) => (
					<div
						key={f.title}
						className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-accent/40"
					>
						<div className="mb-3 flex size-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/8 text-xl">
							{f.icon}
						</div>
						<h3 className="mb-2 text-[0.9rem] font-bold">{f.title}</h3>
						<p className="text-[0.8rem] leading-[1.6] text-muted-foreground">{f.desc}</p>
					</div>
				))}
			</div>

			{/* Comparison */}
			<div className="grid gap-4 sm:grid-cols-2">
				{comparison.map((c) => (
					<div
						key={c.title}
						className={[
							'relative overflow-hidden rounded-2xl border bg-card p-7',
							c.variant === 'bad'
								? 'border-danger/20 before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_top_left,rgba(229,62,62,0.05),transparent_60%)]'
								: 'border-accent3/20 before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_top_left,rgba(61,234,175,0.05),transparent_60%)]',
						].join(' ')}
					>
						<div className="relative mb-5 flex items-center gap-3">
							<div
								className={[
									'flex size-9 items-center justify-center rounded-lg text-lg',
									c.variant === 'bad' ? 'bg-danger/10' : 'bg-accent3/10',
								].join(' ')}
							>
								{c.icon}
							</div>
							<div>
								<p className="text-[0.9rem] font-bold">{c.title}</p>
								<p className="font-mono text-[0.65rem] text-muted-foreground">{c.sub}</p>
							</div>
						</div>
						<ul className="relative space-y-2.5">
							{c.items.map((item) => (
								<li key={item} className="flex items-start gap-2.5 text-[0.82rem] text-muted-foreground">
									<span
										className={[
											'mt-[5px] size-1.5 shrink-0 rounded-full',
											c.variant === 'bad' ? 'bg-danger' : 'bg-accent3',
										].join(' ')}
									/>
									{item}
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</section>
	)
}
