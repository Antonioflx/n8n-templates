export class DateVO {
  readonly value: Date

  private constructor(value: Date) {
    this.value = value
  }

  static now(): DateVO {
    return new DateVO(new Date())
  }

  static from(value: Date | string): DateVO {
    const date = typeof value === 'string' ? new Date(value) : value
    if (Number.isNaN(date.getTime())) throw new Error(`Invalid date: ${String(value)}`)
    return new DateVO(date)
  }

  static addSeconds(seconds: number): DateVO {
    return new DateVO(new Date(Date.now() + seconds * 1000))
  }

  isExpired(): boolean {
    return this.value < new Date()
  }

  isAfter(other: DateVO): boolean {
    return this.value > other.value
  }

  toISOString(): string {
    return this.value.toISOString()
  }
}
