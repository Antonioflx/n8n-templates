export class PositiveNumber {
  readonly value: number

  private constructor(value: number) {
    this.value = value
  }

  static create(value: number): PositiveNumber {
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error(`PositiveNumber must be > 0, got: ${value}`)
    }
    return new PositiveNumber(value)
  }

  add(other: PositiveNumber): PositiveNumber {
    return new PositiveNumber(this.value + other.value)
  }

  toString(): string {
    return String(this.value)
  }
}
