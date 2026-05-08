import { randomUUID } from 'crypto'

export class UniqueId {
  readonly value: string

  private constructor(value: string) {
    this.value = value
  }

  static create(): UniqueId {
    return new UniqueId(randomUUID())
  }

  static from(value: string): UniqueId {
    if (!value) throw new Error('UniqueId cannot be empty')
    return new UniqueId(value)
  }

  equals(other: UniqueId): boolean {
    return this.value === other.value
  }

  toString(): string {
    return this.value
  }
}
