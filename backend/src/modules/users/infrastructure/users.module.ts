import { Module } from '@nestjs/common'
import { PrismaAdapter } from '@/shared/infrastructure/prisma/prisma.adapter'
import { USER_REPOSITORY } from '../domain/repositories/user.repository'
import { PrismaUserRepository } from './repositories/prisma-user.repository'

@Module({
  providers: [
    {
      provide: USER_REPOSITORY,
      useFactory: (prisma: PrismaAdapter) => new PrismaUserRepository(prisma),
      inject: [PrismaAdapter],
    },
  ],
  exports: [USER_REPOSITORY],
})
export class UsersModule {}
