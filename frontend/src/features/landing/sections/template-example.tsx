'use client'

import { Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/shared/components/ui/actions/button'
import { cn } from '@/lib/utils'
import { WorkflowPreview } from '../components/workflow-preview'
import { SectionLabel } from '../components/section-label'

const TEMPLATE = {
	name: 'Multi-Agent Hotel Assistant',
	description:
		'Orquestrador de agentes especializados para atendimento de hóspedes via WhatsApp. Classifica intenções em duas fases e delega para o sub-workflow correto — check-in, checkout, FAQ, pedidos e mais.',
	tags: ['N8N', 'OpenAI', 'Redis', 'PostgreSQL', 'WhatsApp API'],
	stats: { nodes: 18, version: 'v3', difficulty: 'Avançado' },
}

const WORKFLOW_JSON = {
	name: 'Multi-Agent Hotel Assistant',
	nodes: [
		{
			id: 'webhook_in',
			name: '📥 Webhook WhatsApp',
			type: 'n8n-nodes-base.webhook',
			position: [240, 300],
			parameters: {
				path: 'wa-hook',
				httpMethod: 'POST',
				responseMode: 'responseNode',
			},
		},
		{
			id: 'redis_ctx',
			name: '⚡ Redis: get_previous_msg',
			type: 'n8n-nodes-base.redis',
			position: [480, 300],
			parameters: {
				operation: 'get',
				key: '={{ $json.body.from }}',
			},
		},
		{
			id: 'classifier_1',
			name: '🧠 Classifier Fase 1',
			type: '@n8n/n8n-nodes-langchain.openAi',
			position: [720, 300],
			parameters: {
				model: 'gpt-4o-mini',
				prompt: 'Classify intent: greeting | request | information | ticket',
			},
		},
		{
			id: 'classifier_2',
			name: '🧠 Classifier Fase 2',
			type: '@n8n/n8n-nodes-langchain.openAi',
			position: [960, 300],
			parameters: {
				model: 'gpt-4o-mini',
				prompt: 'Refine: authentication | pre_checkin | pre_checkout | check_balance | waiter',
			},
		},
		{
			id: 'switch_agent',
			name: 'Switch → Agente',
			type: 'n8n-nodes-base.switch',
			position: [1200, 300],
		},
		{
			id: 'agent_faq',
			name: '❓ Sub: FAQ',
			type: 'n8n-nodes-base.executeWorkflow',
			position: [1440, 120],
			parameters: { workflowId: { value: 'agent-faq-v3' } },
		},
		{
			id: 'agent_checkin',
			name: '✅ Sub: Check-in',
			type: 'n8n-nodes-base.executeWorkflow',
			position: [1440, 260],
			parameters: { workflowId: { value: 'agent-checkin-v3' } },
		},
		{
			id: 'agent_checkout',
			name: '🚪 Sub: Check-out',
			type: 'n8n-nodes-base.executeWorkflow',
			position: [1440, 400],
			parameters: { workflowId: { value: 'agent-checkout-v3' } },
		},
		{
			id: 'agent_waiter',
			name: '🍽 Sub: Garçom',
			type: 'n8n-nodes-base.executeWorkflow',
			position: [1440, 540],
			parameters: { workflowId: { value: 'agent-waiter-v4' } },
		},
	],
	connections: {
		'📥 Webhook WhatsApp': {
			main: [[{ node: '⚡ Redis: get_previous_msg', type: 'main', index: 0 }]],
		},
		'⚡ Redis: get_previous_msg': {
			main: [[{ node: '🧠 Classifier Fase 1', type: 'main', index: 0 }]],
		},
		'🧠 Classifier Fase 1': {
			main: [[{ node: '🧠 Classifier Fase 2', type: 'main', index: 0 }]],
		},
		'🧠 Classifier Fase 2': {
			main: [[{ node: 'Switch → Agente', type: 'main', index: 0 }]],
		},
		'Switch → Agente': {
			main: [
				[{ node: '❓ Sub: FAQ', type: 'main', index: 0 }],
				[{ node: '✅ Sub: Check-in', type: 'main', index: 0 }],
				[{ node: '🚪 Sub: Check-out', type: 'main', index: 0 }],
				[{ node: '🍽 Sub: Garçom', type: 'main', index: 0 }],
			],
		},
	},
	settings: {
		executionOrder: 'v1',
		saveManualExecutions: true,
		callerPolicy: 'workflowsFromSameOwner',
	},
}

const JSON_STRING = JSON.stringify(WORKFLOW_JSON, null, 2)

type Tab = 'preview' | 'json'

export function TemplateExampleSection() {
	const [tab, setTab] = useState<Tab>('preview')
	const [copied, setCopied] = useState(false)

	function handleCopy() {
		navigator.clipboard.writeText(JSON_STRING)
		setCopied(true)
		setTimeout(() => setCopied(false), 2000)
	}

	function handleDownload() {
		const blob = new Blob([JSON_STRING], { type: 'application/json' })
		const url = URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		a.download = 'multi-agent-hotel-assistant.json'
		a.click()
		URL.revokeObjectURL(url)
	}

	return (
		<section id="templates" className="py-20">
			<SectionLabel>exemplo de uso</SectionLabel>
			<h2 className="mb-3 text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-[1.2] tracking-[-0.02em]">
				Veja como funciona na prática
			</h2>
			<p className="mb-10 max-w-[600px] text-[0.95rem] leading-[1.7] text-muted-foreground">
				Cada template vem com o JSON completo pronto para importar no seu N8N. Visualize o fluxo,
				copie ou baixe — e cole direto no editor.
			</p>

			{/* Template Card */}
			<div className="relative overflow-hidden rounded-2xl border border-border bg-card">
				{/* Subtle glow */}
				<div
					className="pointer-events-none absolute inset-0"
					style={{
						background: 'radial-gradient(ellipse at 50% 0%, rgba(124,110,247,0.06), transparent 55%)',
					}}
				/>

				{/* Card Header */}
				<div className="relative flex flex-col gap-4 border-b border-border p-6 sm:flex-row sm:items-start sm:justify-between">
					<div className="flex items-start gap-4">
						<div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-linear-to-br from-accent/20 to-accent2/15 text-2xl">
							🏨
						</div>
						<div>
							<h3 className="mb-1 text-base font-bold">{TEMPLATE.name}</h3>
							<p className="max-w-md text-[0.82rem] leading-[1.6] text-muted-foreground">
								{TEMPLATE.description}
							</p>
						</div>
					</div>

					{/* Stats */}
					<div className="flex shrink-0 gap-5 font-mono">
						<div>
							<span className="mb-0.5 block text-[0.55rem] uppercase tracking-widest text-muted-foreground">
								Nós
							</span>
							<span className="text-[0.8rem]">{TEMPLATE.stats.nodes}</span>
						</div>
						<div>
							<span className="mb-0.5 block text-[0.55rem] uppercase tracking-widest text-muted-foreground">
								Versão
							</span>
							<span className="text-[0.8rem]">{TEMPLATE.stats.version}</span>
						</div>
						<div>
							<span className="mb-0.5 block text-[0.55rem] uppercase tracking-widest text-muted-foreground">
								Nível
							</span>
							<span className="text-[0.8rem]">{TEMPLATE.stats.difficulty}</span>
						</div>
					</div>
				</div>

				{/* Tags */}
				<div className="relative flex flex-wrap gap-2 border-b border-border px-6 py-3">
					{TEMPLATE.tags.map((tag) => (
						<span
							key={tag}
							className="rounded-md border border-accent/20 bg-accent/8 px-2 py-0.5 font-mono text-[0.62rem] text-accent"
						>
							{tag}
						</span>
					))}
				</div>

				{/* Tabs */}
				<div className="relative flex items-center justify-between border-b border-border px-6 py-2">
					<div className="flex gap-0.5">
						{(['preview', 'json'] as Tab[]).map((t) => (
							<button
								key={t}
								type="button"
								onClick={() => setTab(t)}
								className={cn(
									'rounded-md px-3 py-1.5 font-mono text-[0.68rem] transition-colors',
									tab === t
										? 'bg-accent/10 text-accent'
										: 'text-muted-foreground hover:text-foreground',
								)}
							>
								{t === 'preview' ? '⚡ Preview' : '{ } JSON'}
							</button>
						))}
					</div>

					{tab === 'json' && (
						<div className="flex gap-2">
							<Button variant="ghost" size="xs" onClick={handleCopy}>
								{copied ? <Check size={12} /> : <Copy size={12} />}
								{copied ? 'Copiado!' : 'Copiar'}
							</Button>
							<Button variant="outline" size="xs" onClick={handleDownload}>
								<Download size={12} />
								Baixar .json
							</Button>
						</div>
					)}
				</div>

				{/* Tab Content */}
				<div className="relative">
					{tab === 'preview' ? (
						<WorkflowPreview />
					) : (
						<pre className="max-h-96 overflow-auto p-6 font-mono text-[0.72rem] leading-[1.7] text-muted-foreground">
							<code>{JSON_STRING}</code>
						</pre>
					)}
				</div>
			</div>
		</section>
	)
}
