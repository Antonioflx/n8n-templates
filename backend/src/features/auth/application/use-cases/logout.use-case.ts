import { Inject, Injectable } from '@nestjs/common'
import { REFRESH_TOKEN_REPOSITORY } from '../../domain/repositories/refresh-token.repository'
import type { RefreshTokenRepository } from '../../domain/repositories/refresh-token.repository'

@Injectable()
export class LogoutUseCase {
  constructor(
    @Inject(REFRESH_TOKEN_REPOSITORY) private readonly rtRepo: RefreshTokenRepository,
  ) {}

  async execute(refreshToken: string): Promise<void> {
    await this.rtRepo.delete(refreshToken)
  }
}
