import { ConfigService } from '@nestjs/config';
import { CookieOptions } from 'express';

export function getAuthCookieConfig(
  configService: ConfigService,
): CookieOptions {
  const isProduction =
    configService.getOrThrow<string>('NODE_ENV') === 'production';

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: '/auth',
  };
}
