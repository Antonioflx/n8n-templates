import { Inject, Injectable, UnauthorizedException } from '@nestjs/common'
import { DateVO } from '@/shared/kernel/value-objects/date.vo'
import { USER_REPOSITORY } from '@/modules/users/domain/repositories/user.repository'
import type { UserRepository } from '@/modules/users/domain/repositories/user.repository'
import type { AuthTokensDto } from '../dtos/auth-tokens.dto'
import type { LoginDto } from '../dtos/login.dto'
import { TOKEN_PORT } from '../ports/token.port'
import type { TokenPort } from '../ports/token.port'
import { REFRESH_TOKEN_REPOSITORY } from '../../domain/repositories/refresh-token.repository'
import type { RefreshTokenRepository } from '../../domain/repositories/refresh-token.repository'

const REFRESH_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7

@Injectable()
export class LoginUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepo: UserRepository,
    @Inject(REFRESH_TOKEN_REPOSITORY) private readonly rtRepo: RefreshTokenRepository,
    @Inject(TOKEN_PORT) private readonly tokenPort: TokenPort,
  ) {}

  async execute(dto: LoginDto): Promise<AuthTokensDto> {
    const user = await this.userRepo.findByEmail(dto.email.toLowerCase())
    if (!user) throw new UnauthorizedException('Invalid credentials')

    const isValid = await user.verifyPassword(dto.password)
    if (!isValid) throw new UnauthorizedException('Invalid credentials')

    const accessToken = this.tokenPort.generateAccessToken({
      sub: user.id.value,
      email: user.email.value,
    })
    const refreshToken = this.tokenPort.generateRefreshToken()
    const expiresAt = DateVO.addSeconds(REFRESH_TOKEN_TTL_SECONDS).value

    await this.rtRepo.save(user.id.value, refreshToken, expiresAt)

    return { accessToken, refreshToken }
  }
}
