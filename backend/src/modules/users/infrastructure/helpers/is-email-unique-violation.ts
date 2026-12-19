import { QueryFailedError } from 'typeorm';

export function isEmailUniqueViolation(error: unknown): boolean {
  if (!(error instanceof QueryFailedError)) {
    return false;
  }

  const driverError = error.driverError as {
    code?: string;
    constraint?: string;
  };

  return (
    driverError.code === '23505' &&
    driverError.constraint === 'UQ_97672ac88f789774dd47f7c8be3'
  );
}
