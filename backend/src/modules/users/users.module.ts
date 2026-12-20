import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersController } from './presentation/controllers/users.controller';
import { CreateUserUseCase } from './application/useCases/createUser/createUserUseCase';
import { GetUserByEmailUseCase } from './application/useCases/get-user-by-email/getUserByEmailUseCase';
import { FindByIdUseCase } from './application/useCases/find-by-id/findByIdUseCase';

import { USER_REPOSITORY_TOKEN } from './domain/repositories/users.repository.token';
import { TypeOrmUserRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-users.repository';
import { User as OrmUser } from './infrastructure/persistence/typeorm/entities/user.orm-entity';

@Module({
  imports: [TypeOrmModule.forFeature([OrmUser])],
  controllers: [UsersController],
  providers: [
    CreateUserUseCase,
    GetUserByEmailUseCase,
    FindByIdUseCase,
    {
      provide: USER_REPOSITORY_TOKEN,
      useClass: TypeOrmUserRepository,
    },
  ],
  exports: [CreateUserUseCase, USER_REPOSITORY_TOKEN],
})
export class UsersModule {}
