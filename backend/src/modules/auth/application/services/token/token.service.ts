import { JwtPayload } from '../../../../../shared/types/jwt-payload';

export interface ITokenService {
  generateAccessToken(payload: JwtPayload): Promise<string>;

  generateRefreshToken(payload: JwtPayload): Promise<string>;

  verifyAccessToken(accessToken: string): Promise<JwtPayload>;

  verifyRefreshToken(refreshToken: string): Promise<JwtPayload>;
}
