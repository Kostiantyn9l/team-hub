import { Inject, Injectable } from '@nestjs/common';

import { USER_REPOSITORY_TOKEN } from '@/modules/users/domain/repositories/users.repository.token';
import type { IUserRepository } from '@/modules/users/domain/repositories/users.repository.interface';

import { NotFoundError } from '@/shared/errors/error-categories';

import { UserResponseDto } from '../../dto/user-response.dto';

@Injectable()
export class FindByIdUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundError('USER_NOT_FOUND', 'User not found');
    }

    return {
      id: user.Id,
      name: user.Name.value,
      email: user.Email.value,
      isEmailVerified: user.IsEmailVerified,
      createdAt: user.CreatedAt as Date,
      updatedAt: user.UpdatedAt as Date,
    };
  }
}
