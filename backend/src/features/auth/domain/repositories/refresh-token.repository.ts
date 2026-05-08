export interface StoredRefreshToken {
  userId: string
  expiresAt: Date
}

export interface RefreshTokenRepository {
  find(token: string): Promise<StoredRefreshToken | null>
  save(userId: string, token: string, expiresAt: Date): Promise<void>
  delete(token: string): Promise<void>
  deleteAllByUserId(userId: string): Promise<void>
}

export const REFRESH_TOKEN_REPOSITORY = Symbol('REFRESH_TOKEN_REPOSITORY')
