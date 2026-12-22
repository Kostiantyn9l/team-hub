import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Res,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Response } from 'express';

import { RegisterUseCase } from '../../application/use-cases/register/RegisterUseCase';
import { LoginUseCase } from '../../application/use-cases/login/LoginUseCase';

import { CreateUserDto } from '@/modules/users/application/dto/create-user/create-user.dto';
import { LoginDto } from '../../application/dto/login/login.dto';

import { setRefreshCookie } from '../../infrastructure/helpers/auth-cookie.helper';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerUseCase: RegisterUseCase,
    private readonly loginUseCase: LoginUseCase,
    private readonly configService: ConfigService,
  ) {}

  @Post('register')
  async register(
    @Body() dto: CreateUserDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.registerUseCase.execute(dto);

    setRefreshCookie(res, result.refreshToken, this.configService);

    return {
      user: result.user,
      accessToken: result.accessToken,
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.loginUseCase.execute(dto);

    setRefreshCookie(res, result.refreshToken, this.configService);

    return {
      user: result.user,
      accessToken: result.accessToken,
    };
  }
}
