import createMiddleware from 'next-intl/middleware'

export const intlMiddleware = createMiddleware({
	locales: ['pt-BR', 'en-US'],
	defaultLocale: 'pt-BR',
})
