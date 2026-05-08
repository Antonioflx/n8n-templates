import type { PrismaAdapter } from '@/shared/infrastructure/prisma/prisma.adapter'
import { DateVO } from '@/shared/kernel/value-objects/date.vo'
import { Email } from '@/shared/kernel/value-objects/email.vo'
import { UniqueId } from '@/shared/kernel/value-objects/unique-id.vo'
import { UserEntity } from '../../domain/entities/user.entity'
import type { UserRepository } from '../../domain/repositories/user.repository'

type UserRow = { id: string; email: string; password: string; createdAt: Date }

export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaAdapter) {}

  async findByEmail(email: string): Promise<UserEntity | null> {
    const row = await this.prisma.user.findUnique({ where: { email } })
    return row ? this.toEntity(row) : null
  }

  async findById(id: string): Promise<UserEntity | null> {
    const row = await this.prisma.user.findUnique({ where: { id } })
    return row ? this.toEntity(row) : null
  }

  private toEntity(row: UserRow): UserEntity {
    return new UserEntity({
      id: UniqueId.from(row.id),
      email: Email.create(row.email),
      passwordHash: row.password,
      createdAt: DateVO.from(row.createdAt),
    })
  }
}
