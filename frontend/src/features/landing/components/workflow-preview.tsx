import { cn } from '@/lib/utils'

type NodeVariant = 'webhook' | 'redis' | 'classifier' | 'switch' | 'agent'

const NODE_STYLES: Record<NodeVariant, { bg: string; border: string; textClass: string }> = {
	webhook: {
		bg: 'rgba(124,110,247,0.15)',
		border: 'rgba(124,110,247,0.4)',
		textClass: 'text-accent',
	},
	redis: {
		bg: 'rgba(229,62,62,0.1)',
		border: 'rgba(229,62,62,0.3)',
		textClass: 'text-danger',
	},
	classifier: {
		bg: 'rgba(224,108,245,0.1)',
		border: 'rgba(224,108,245,0.3)',
		textClass: 'text-accent2',
	},
	switch: {
		bg: 'rgba(124,110,247,0.08)',
		border: 'rgba(124,110,247,0.2)',
		textClass: 'text-accent',
	},
	agent: {
		bg: 'rgba(245,162,61,0.1)',
		border: 'rgba(245,162,61,0.3)',
		textClass: 'text-warn',
	},
}

const MAIN_FLOW: Array<{ icon: string; label: string; sub: string; variant: NodeVariant }> = [
	{
		icon: '📥',
		label: 'Webhook WhatsApp',
		sub: 'entrada da mensagem',
		variant: 'webhook',
	},
	{
		icon: '⚡',
		label: 'Redis: get_previous_msg',
		sub: 'histórico de contexto',
		variant: 'redis',
	},
	{
		icon: '🧠',
		label: 'Classifier Fase 1',
		sub: 'greeting · request · information · ticket',
		variant: 'classifier',
	},
	{
		icon: '🧠',
		label: 'Classifier Fase 2',
		sub: 'authentication · checkin · checkout · waiter',
		variant: 'classifier',
	},
	{
		icon: '🔀',
		label: 'Switch → Agente',
		sub: 'roteamento por intent',
		variant: 'switch',
	},
]

const AGENTS: Array<{ icon: string; label: string }> = [
	{ icon: '❓', label: 'FAQ' },
	{ icon: '✅', label: 'Check-in' },
	{ icon: '🚪', label: 'Check-out' },
	{ icon: '🍽', label: 'Garçom' },
]

function FlowArrow() {
	return (
		<div className="flex flex-col items-center py-0.5">
			<div
				className="h-6 w-px"
				style={{
					background: 'linear-gradient(to bottom, rgba(42,42,58,1), rgba(124,110,247,0.5))',
				}}
			/>
			<div
				className="size-0"
				style={{
					borderLeft: '4px solid transparent',
					borderRight: '4px solid transparent',
					borderTop: '5px solid rgba(124,110,247,0.5)',
				}}
			/>
		</div>
	)
}

interface NodeBoxProps {
	icon: string
	label: string
	sub?: string
	variant: NodeVariant
}

function NodeBox({ icon, label, sub, variant }: NodeBoxProps) {
	const { bg, border, textClass } = NODE_STYLES[variant]

	return (
		<div className="flex flex-col items-center gap-1">
			<div
				className={cn(
					'cursor-default rounded-[10px] border px-3 py-1.5 text-center text-[0.78rem] font-semibold whitespace-nowrap transition-transform hover:scale-105',
					textClass,
				)}
				style={{ background: bg, borderColor: border }}
			>
				{icon} {label}
			</div>
			{sub && (
				<span className="max-w-[240px] text-center font-mono text-[0.58rem] text-muted-foreground">
					{sub}
				</span>
			)}
		</div>
	)
}

export function WorkflowPreview() {
	return (
		<div className="overflow-x-auto">
			<div className="flex min-w-[580px] flex-col items-center px-8 py-7">
				{/* Label */}
				<p className="mb-6 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-muted-foreground">
					{'// '}fluxo de orquestração · visão simplificada
				</p>

				{/* Main chain */}
				{MAIN_FLOW.map((node, i) => (
					<div key={node.label} className="flex flex-col items-center">
						<NodeBox {...node} />
						{i < MAIN_FLOW.length - 1 && <FlowArrow />}
					</div>
				))}

				{/* Branch junction */}
				<div className="flex w-full flex-col items-center">
					<FlowArrow />

					{/* Horizontal connector line */}
					<div
						className="h-px w-full"
						style={{
							background:
								'linear-gradient(to right, transparent, rgba(124,110,247,0.3) 20%, rgba(124,110,247,0.3) 80%, transparent)',
						}}
					/>

					{/* Agent nodes */}
					<div className="flex w-full justify-around">
						{AGENTS.map((agent) => (
							<div key={agent.label} className="flex flex-col items-center gap-1.5">
								<div
									className="h-5 w-px"
									style={{ background: 'rgba(124,110,247,0.3)' }}
								/>
								<NodeBox icon={agent.icon} label={agent.label} variant="agent" />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
