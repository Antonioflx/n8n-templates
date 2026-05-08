import { Module } from '@nestjs/common'
import { UsersModule } from '@/modules/users/infrastructure/users.module'
import { PrismaAdapter } from '@/shared/infrastructure/prisma/prisma.adapter'
import { TOKEN_PORT } from '../application/ports/token.port'
import { LoginUseCase } from '../application/use-cases/login.use-case'
import { LogoutUseCase } from '../application/use-cases/logout.use-case'
import { RefreshTokenUseCase } from '../application/use-cases/refresh-token.use-case'
import { REFRESH_TOKEN_REPOSITORY } from '../domain/repositories/refresh-token.repository'
import { JwtTokenAdapter } from './adapters/jwt-token.adapter'
import { AuthController } from './http/auth.controller'
import { PrismaRefreshTokenRepository } from './repositories/prisma-refresh-token.repository'

@Module({
  imports: [UsersModule],
  controllers: [AuthController],
  providers: [
    {
      provide: REFRESH_TOKEN_REPOSITORY,
      useFactory: (prisma: PrismaAdapter) => new PrismaRefreshTokenRepository(prisma),
      inject: [PrismaAdapter],
    },
    { provide: TOKEN_PORT, useClass: JwtTokenAdapter },
    LoginUseCase,
    RefreshTokenUseCase,
    LogoutUseCase,
  ],
  exports: [TOKEN_PORT],
})
export class AuthModule {}
