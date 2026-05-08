import { compare } from 'bcryptjs'
import type { DateVO } from '@/shared/kernel/value-objects/date.vo'
import type { Email } from '@/shared/kernel/value-objects/email.vo'
import type { UniqueId } from '@/shared/kernel/value-objects/unique-id.vo'

interface UserProps {
  id: UniqueId
  email: Email
  passwordHash: string
  createdAt: DateVO
}

export class UserEntity {
  readonly id: UniqueId
  readonly email: Email
  readonly passwordHash: string
  readonly createdAt: DateVO

  constructor(props: UserProps) {
    this.id = props.id
    this.email = props.email
    this.passwordHash = props.passwordHash
    this.createdAt = props.createdAt
  }

  async verifyPassword(plain: string): Promise<boolean> {
    return compare(plain, this.passwordHash)
  }
}
