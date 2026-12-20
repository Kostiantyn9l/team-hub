import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { getEnvFilePath } from './infrastructure/config/env-path';

import { PostgresModule } from './infrastructure/postgres/postgres.module';
import { RedisModule } from './infrastructure/redis/redis.module';

import { SecurityModule } from './shared/security/security.module';

import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: getEnvFilePath(),
    }),
    PostgresModule,
    RedisModule,

    SecurityModule,

    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}
