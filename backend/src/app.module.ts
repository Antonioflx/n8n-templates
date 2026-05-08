import { Module } from '@nestjs/common'
import { AuthModule } from './features/auth/infrastructure/auth.module'
import { PrismaModule } from './shared/infrastructure/prisma/prisma.module'

@Module({
  imports: [PrismaModule, AuthModule],
})
export class AppModule {}
