import { MysqlDriverError } from '../interfaces';

export function getDriverErrorCode(exception: unknown): string | undefined {
  if (
    exception &&
    typeof exception === 'object' &&
    'driverError' in exception
  ) {
    const driverError = (exception as { driverError?: unknown }).driverError;

    if (
      driverError &&
      typeof driverError === 'object' &&
      'code' in driverError
    ) {
      return (driverError as MysqlDriverError).code;
    }
  }

  return undefined;
}
