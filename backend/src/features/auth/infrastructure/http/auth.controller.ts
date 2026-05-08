import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common'
import type { Request, Response } from 'express'
import { LoginUseCase } from '../../application/use-cases/login.use-case'
import { LogoutUseCase } from '../../application/use-cases/logout.use-case'
import { RefreshTokenUseCase } from '../../application/use-cases/refresh-token.use-case'
import type { TokenPayload } from '../../application/ports/token.port'
import { CurrentUser } from './decorators/current-user.decorator'
import { JwtGuard } from './guards/jwt.guard'

const REFRESH_COOKIE = 'refresh_token'

const cookieOptions = {
  httpOnly: true,
  sameSite: 'strict' as const,
  secure: process.env.NODE_ENV === 'production',
  maxAge: 7 * 24 * 60 * 60 * 1000,
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
    private readonly logoutUseCase: LogoutUseCase,
  ) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() body: { email: string; password: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const { accessToken, refreshToken } = await this.loginUseCase.execute(body)
    res.cookie(REFRESH_COOKIE, refreshToken, cookieOptions)
    return { accessToken }
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token: string | undefined = req.cookies[REFRESH_COOKIE]
    if (!token) throw new UnauthorizedException('No refresh token')

    const { accessToken, refreshToken } = await this.refreshTokenUseCase.execute(token)
    res.cookie(REFRESH_COOKIE, refreshToken, cookieOptions)
    return { accessToken }
  }

  @Post('logout')
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token: string | undefined = req.cookies[REFRESH_COOKIE]
    if (token) await this.logoutUseCase.execute(token)
    res.clearCookie(REFRESH_COOKIE)
  }

  @Post('me')
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.OK)
  me(@CurrentUser() user: TokenPayload) {
    return { sub: user.sub, email: user.email }
  }
}
