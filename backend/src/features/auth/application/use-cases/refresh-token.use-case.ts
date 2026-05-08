import { Inject, Injectable, UnauthorizedException } from '@nestjs/common'
import { DateVO } from '@/shared/kernel/value-objects/date.vo'
import { USER_REPOSITORY } from '@/modules/users/domain/repositories/user.repository'
import type { UserRepository } from '@/modules/users/domain/repositories/user.repository'
import type { AuthTokensDto } from '../dtos/auth-tokens.dto'
import { TOKEN_PORT } from '../ports/token.port'
import type { TokenPort } from '../ports/token.port'
import { REFRESH_TOKEN_REPOSITORY } from '../../domain/repositories/refresh-token.repository'
import type { RefreshTokenRepository } from '../../domain/repositories/refresh-token.repository'

const REFRESH_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepo: UserRepository,
    @Inject(REFRESH_TOKEN_REPOSITORY) private readonly rtRepo: RefreshTokenRepository,
    @Inject(TOKEN_PORT) private readonly tokenPort: TokenPort,
  ) {}

  async execute(token: string): Promise<AuthTokensDto> {
    const stored = await this.rtRepo.find(token)
    if (!stored) throw new UnauthorizedException('Invalid refresh token')

    if (DateVO.from(stored.expiresAt).isExpired()) {
      await this.rtRepo.delete(token)
      throw new UnauthorizedException('Refresh token expired')
    }

    const user = await this.userRepo.findById(stored.userId)
    if (!user) throw new UnauthorizedException('User not found')

    await this.rtRepo.delete(token)

    const newAccessToken = this.tokenPort.generateAccessToken({
      sub: user.id.value,
      email: user.email.value,
    })
    const newRefreshToken = this.tokenPort.generateRefreshToken()
    const newExpiresAt = DateVO.addSeconds(REFRESH_TOKEN_TTL_SECONDS).value

    await this.rtRepo.save(user.id.value, newRefreshToken, newExpiresAt)

    return { accessToken: newAccessToken, refreshToken: newRefreshToken }
  }
}
