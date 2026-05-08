const GRAIN_SVG =
	"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")"

export function BackgroundEffects() {
	return (
		<>
			<div
				className="pointer-events-none fixed rounded-full"
				style={{ width: 600, height: 600, background: 'rgba(124,110,247,0.08)', filter: 'blur(120px)', top: -200, left: -200 }}
			/>
			<div
				className="pointer-events-none fixed rounded-full"
				style={{ width: 400, height: 400, background: 'rgba(224,108,245,0.06)', filter: 'blur(120px)', top: '40%', right: -100 }}
			/>
			<div
				className="pointer-events-none fixed rounded-full"
				style={{ width: 300, height: 300, background: 'rgba(61,234,175,0.05)', filter: 'blur(120px)', bottom: 0, left: '30%' }}
			/>
			<div
				className="pointer-events-none fixed inset-0 z-50 opacity-40"
				style={{ backgroundImage: GRAIN_SVG }}
			/>
		</>
	)
}
