import type { PrismaAdapter } from '@/shared/infrastructure/prisma/prisma.adapter'
import type { RefreshTokenRepository, StoredRefreshToken } from '../../domain/repositories/refresh-token.repository'

export class PrismaRefreshTokenRepository implements RefreshTokenRepository {
  constructor(private readonly prisma: PrismaAdapter) {}

  async find(token: string): Promise<StoredRefreshToken | null> {
    const row = await this.prisma.refreshToken.findUnique({ where: { token } })
    if (!row) return null
    return { userId: row.userId, expiresAt: row.expiresAt }
  }

  async save(userId: string, token: string, expiresAt: Date): Promise<void> {
    await this.prisma.refreshToken.create({ data: { token, userId, expiresAt } })
  }

  async delete(token: string): Promise<void> {
    await this.prisma.refreshToken.deleteMany({ where: { token } })
  }

  async deleteAllByUserId(userId: string): Promise<void> {
    await this.prisma.refreshToken.deleteMany({ where: { userId } })
  }
}
