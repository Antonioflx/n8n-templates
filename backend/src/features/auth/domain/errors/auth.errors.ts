import { DomainError } from '@/shared/errors/domain.error'

export class InvalidCredentialsError extends DomainError {
  constructor() {
    super('Invalid email or password', 'AUTH_INVALID_CREDENTIALS')
  }
}

export class TokenExpiredError extends DomainError {
  constructor() {
    super('Token has expired', 'AUTH_TOKEN_EXPIRED')
  }
}

export class TokenInvalidError extends DomainError {
  constructor() {
    super('Token is invalid', 'AUTH_TOKEN_INVALID')
  }
}
