import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common'
import type { Request } from 'express'
import { TOKEN_PORT } from '../../../application/ports/token.port'
import type { TokenPort } from '../../../application/ports/token.port'

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(@Inject(TOKEN_PORT) private readonly tokenPort: TokenPort) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>()
    const token = this.extractToken(request)
    if (!token) throw new UnauthorizedException('Missing token')

    const payload = this.tokenPort.verifyAccessToken(token)
    request['user'] = payload
    return true
  }

  private extractToken(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? []
    return type === 'Bearer' ? token : undefined
  }
}
