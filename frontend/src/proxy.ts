import type { NextRequest } from 'next/server'
import { intlMiddleware } from '@/lib/i18n/middleware'

export function proxy(request: NextRequest) {
	const authResponse = authMiddleware(request)
	if (authResponse) return authResponse

	return intlMiddleware(request)
}

function authMiddleware(_request: NextRequest): null {
	// TODO: implement JWT check when auth module is ready
	return null
}

export const config = {
	matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
