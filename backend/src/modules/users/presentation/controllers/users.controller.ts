import { Controller, Get, Query, UseGuards } from '@nestjs/common';

import { CreateUserUseCase } from '../../application/useCases/createUser/createUserUseCase';
import { GetUserByEmailUseCase } from '../../application/useCases/get-user-by-email/getUserByEmailUseCase';
import { GetUserByEmailDto } from '../../application/dto/get-user-by-email/get-user-by-email.dto';
import { FindByIdUseCase } from '../../application/useCases/find-by-id/findByIdUseCase';

import { JwtAuthGuard } from '@/shared/security/guards/jwt-auth.guard';
import type { AuthUser } from '@/shared/types/auth-user.interface';
import { CurrentUser } from '@/shared/decorators/current-user.decorator';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserByEmailUseCase: GetUserByEmailUseCase,
    private readonly findByIdUseCase: FindByIdUseCase,
  ) {}

  @Get()
  async get(@Query() dto: GetUserByEmailDto) {
    return this.getUserByEmailUseCase.execute(dto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMe(@CurrentUser() user: AuthUser) {
    return this.findByIdUseCase.execute(user.userId);
  }
}
