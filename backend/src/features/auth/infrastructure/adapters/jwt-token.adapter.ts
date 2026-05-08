import { randomUUID } from 'node:crypto'
import { Injectable, UnauthorizedException } from '@nestjs/common'
import { sign, verify } from 'jsonwebtoken'
import type { TokenPayload, TokenPort } from '../../application/ports/token.port'

const TTL_MULTIPLIERS: Record<string, number> = { d: 86400, h: 3600, m: 60, s: 1 }

function parseTtlToSeconds(val: string): number {
  const match = /^(\d+)(d|h|m|s)$/.exec(val)
  if (!match) return 7 * 86400
  return Number(match[1]) * (TTL_MULTIPLIERS[match[2]] ?? 86400)
}

@Injectable()
export class JwtTokenAdapter implements TokenPort {
  private readonly secret: string
  private readonly expiresInSeconds: number

  constructor() {
    const secret = process.env.JWT_SECRET
    if (!secret) throw new Error('JWT_SECRET environment variable is not set')
    this.secret = secret
    this.expiresInSeconds = parseTtlToSeconds(process.env.JWT_EXPIRES_IN ?? '7d')
  }

  generateAccessToken(payload: TokenPayload): string {
    return sign(payload, this.secret, { expiresIn: this.expiresInSeconds })
  }

  generateRefreshToken(): string {
    return randomUUID()
  }

  verifyAccessToken(token: string): TokenPayload {
    try {
      return verify(token, this.secret) as TokenPayload
    } catch {
      throw new UnauthorizedException('Invalid token')
    }
  }
}
