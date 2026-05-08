// app/layout.tsx
import type { Metadata } from 'next'
import { JetBrains_Mono, Syne } from 'next/font/google'
import { Toaster } from 'sonner'
import { QueryProvider } from '@/lib/service/provider.'
import { ThemeProvider } from '@/lib/theme/provider'
import './globals.css'

const syne = Syne({
	variable: '--font-syne',
	subsets: ['latin'],
	weight: ['400', '600', '700', '800'],
})

const jetbrainsMono = JetBrains_Mono({
	variable: '--font-jetbrains-mono',
	subsets: ['latin'],
	weight: ['400', '500'],
})

export const metadata: Metadata = {
	title: 'N8N Templates Hub',
	description: 'Biblioteca de templates N8N prontos para usar',
}

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html
			lang="pt-BR"
			className={`${syne.variable} ${jetbrainsMono.variable}`}
			suppressHydrationWarning
		>
			<body className="flex min-h-screen flex-col bg-bg text-text antialiased">
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<QueryProvider>
						{children}
						<Toaster position="bottom-left" richColors theme="dark" />
					</QueryProvider>
				</ThemeProvider>
			</body>
		</html>
	)
}
