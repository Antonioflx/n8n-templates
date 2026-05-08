function resolveBase(): string {
	if (typeof window !== 'undefined') return '/api'
	return process.env.BACKEND_URL ?? '/api'
}

type ApiError = { status: number; message: string }

type RequestOptions = {
	body?: unknown
	headers?: Record<string, string>
	cache?: RequestCache
}

async function request<T>(method: string, path: string, options: RequestOptions = {}): Promise<T> {
	const res = await fetch(`${resolveBase()}${path}`, {
		method,
		credentials: 'include',
		headers: { 'Content-Type': 'application/json', ...options.headers },
		body: options.body != null ? JSON.stringify(options.body) : undefined,
		cache: options.cache,
	})

	if (!res.ok) {
		const payload = await res.json().catch(() => ({}))
		const err: ApiError = { status: res.status, message: payload?.message ?? res.statusText }
		throw err
	}

	const text = await res.text()
	return (text ? JSON.parse(text) : undefined) as T
}

export const api = {
	get: <T>(path: string, opts?: Omit<RequestOptions, 'body'>) =>
		request<T>('GET', path, opts),

	post: <T>(path: string, body?: unknown, opts?: Omit<RequestOptions, 'body'>) =>
		request<T>('POST', path, { ...opts, body }),

	put: <T>(path: string, body?: unknown, opts?: Omit<RequestOptions, 'body'>) =>
		request<T>('PUT', path, { ...opts, body }),

	patch: <T>(path: string, body?: unknown, opts?: Omit<RequestOptions, 'body'>) =>
		request<T>('PATCH', path, { ...opts, body }),

	delete: <T>(path: string, opts?: Omit<RequestOptions, 'body'>) =>
		request<T>('DELETE', path, opts),
}
