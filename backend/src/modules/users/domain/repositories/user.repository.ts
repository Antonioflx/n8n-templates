import type { UserEntity } from '../entities/user.entity'

export interface UserRepository {
  findByEmail(email: string): Promise<UserEntity | null>
  findById(id: string): Promise<UserEntity | null>
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY')
