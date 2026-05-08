import type { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

export async function seedAdmin(prisma: PrismaClient) {
	const email = process.env.ADMIN_EMAIL
	const rawPassword = process.env.ADMIN_PASSWORD

	if (!email || !rawPassword) {
		throw new Error(
			'ADMIN_EMAIL and ADMIN_PASSWORD must be set in environment variables',
		)
	}
	const password = await hash(rawPassword, 12)

	await prisma.user.upsert({
		where: { email },
		update: {},
		create: { email, password },
	})

	console.log(`✓ Admin seeded: ${email}`)
}
