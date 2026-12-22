import { ConfigService } from '@nestjs/config';
import { Response } from 'express';
import { getAuthCookieConfig } from '../config/auth-cookie.config';

const REFRESH_COOKIE_NAME = 'refreshToken';

export function setRefreshCookie(
  res: Response,
  refreshToken: string,
  configService: ConfigService,
): void {
  const options = getAuthCookieConfig(configService);

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, options);
}

export function clearRefreshCookie(
  res: Response,
  configService: ConfigService,
): void {
  const options = getAuthCookieConfig(configService);

  res.clearCookie(REFRESH_COOKIE_NAME, options);
}
