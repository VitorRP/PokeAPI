export class BaseValidator {
  protected static isNumber(value: unknown): value is number {
    return typeof value === 'number';
  }

  protected static isString(value: unknown): value is string {
    return typeof value === 'string';
  }

  protected static isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }

  protected static isArray(value: unknown): value is unknown[] {
    return Array.isArray(value);
  }
}
