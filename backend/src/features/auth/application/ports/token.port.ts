export interface TokenPayload {
  sub: string
  email: string
}

export interface TokenPort {
  generateAccessToken(payload: TokenPayload): string
  generateRefreshToken(): string
  verifyAccessToken(token: string): TokenPayload
}

export const TOKEN_PORT = Symbol('TOKEN_PORT')
