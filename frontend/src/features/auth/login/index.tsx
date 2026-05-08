'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Loader2, Mail } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/shared/components/ui/actions/button'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/shared/components/ui/form'
import { Input } from '@/shared/components/ui/input'
import { useLogin } from './api'
import { type LoginSchema, loginSchema } from './zod'

export function LoginForm() {
	const [showPw, setShowPw] = useState(false)
	const { mutate, isPending } = useLogin()

	const form = useForm<LoginSchema>({
		resolver: zodResolver(loginSchema),
		defaultValues: { email: '', password: '' },
	})

	function onSubmit(data: LoginSchema) {
		mutate(data)
	}

	return (
		<div className="w-full max-w-105 animate-in fade-in slide-in-from-bottom-4 duration-500">
			{/* Card */}
			<div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8">
				<div
					className="pointer-events-none absolute inset-0"
					style={{
						background:
							'radial-gradient(ellipse at 50% 0%, rgba(124,110,247,0.05), transparent 60%)',
					}}
				/>

				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
										{'// e-mail'}
									</FormLabel>
									<FormControl>
										<Input
											type="email"
											placeholder="admin@exemplo.com"
											autoComplete="email"
											prefix={<Mail size={14} />}
											{...field}
										/>
									</FormControl>
									<FormMessage className="font-mono text-[0.7rem]" />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="password"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
										{'// senha'}
									</FormLabel>
									<FormControl>
										<Input
											type={showPw ? 'text' : 'password'}
											placeholder="••••••••••"
											autoComplete="current-password"
											suffix={
												<button
													type="button"
													onClick={() => setShowPw((v) => !v)}
													className="text-muted-foreground transition-colors hover:text-foreground"
													aria-label={
														showPw ? 'Ocultar senha' : 'Mostrar senha'
													}
												>
													{showPw ? <EyeOff size={14} /> : <Eye size={14} />}
												</button>
											}
											{...field}
										/>
									</FormControl>
									<FormMessage className="font-mono text-[0.7rem]" />
								</FormItem>
							)}
						/>

						<Button
							variant="gradient"
							type="submit"
							disabled={isPending}
							className="w-full"
						>
							{isPending ? (
								<Loader2 size={16} className="animate-spin" />
							) : (
								'Entrar'
							)}
						</Button>
					</form>
				</Form>

				<hr className="my-6 h-px border-none bg-linear-to-r from-transparent via-border to-transparent" />

				<p className="text-center font-mono text-[0.62rem] leading-relaxed text-muted-foreground">
					Acesso exclusivo para administradores.
				</p>
			</div>
		</div>
	)
}
