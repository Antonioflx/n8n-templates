import { getRequestConfig } from 'next-intl/server'

const defaultLocale = 'pt-BR'

export default getRequestConfig(async ({ requestLocale }) => {
	const locale = (await requestLocale) ?? defaultLocale

	return {
		locale,
		messages: (await import(`./languages/${locale}.json`)).default,
	}
})
