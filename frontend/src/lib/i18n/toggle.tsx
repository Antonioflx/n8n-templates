'use client'

import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { Button } from '@/shared/components/ui/actions/button'
import { Span } from '@/shared/components/ui/typography'

const LOCALES = {
	'pt-BR': { flag: '/images/flags/br.jpg', label: 'BR' },
	'en-US': { flag: '/images/flags/us.jpg', label: 'US' },
} as const

type SupportedLocale = keyof typeof LOCALES

export function LanguageToggle() {
	const locale = useLocale() as SupportedLocale
	const pathname = usePathname()
	const router = useRouter()
	const t = useTranslations('LanguageToggle')

	const next: SupportedLocale = locale === 'pt-BR' ? 'en-US' : 'pt-BR'
	const current = LOCALES[locale]

	function handleSwitch() {
		router.push(pathname.replace(`/${locale}`, `/${next}`))
	}

	return (
		<Button
			variant='ghost'
			size='sm'
			onClick={handleSwitch}
			aria-label={t('switchTo', { locale: next })}
		>
			<Image
				src={current.flag}
				alt={locale}
				width={20}
				height={14}
				className='rounded-xs object-cover'
			/>
			<Span variant='technical'>{current.label}</Span>
		</Button>
	)
}
