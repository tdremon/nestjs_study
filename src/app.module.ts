import { Module } from '@nestjs/common';
import { SentryModule } from '@sentry/nestjs/setup';
import { AppController } from './app.controller';
import { AppService } from './app.service';
// import { APP_FILTER } from '@nestjs/core';
// import { SentryGlobalFilter } from '@sentry/nestjs/setup';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CrudModule } from './crud/crud.module';
import { CrudData } from './crud/entities/crud-data.entity';
import { AuthService } from './auth/auth.service';

@Module({
  imports: [
    // SentryModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'mysql', // 데이터베이스 타입
      host: '127.0.0.1',
      port: 3307,
      username: process.env.DB_USERNAME || 'scshin',
      password: process.env.DB_PASSWORD || 'scshin',
      database: process.env.DB_DATABASE || 'projectdw',
      entities: [CrudData], // 사용할 엔티티 등록
      // synchronize: true, // 중요: 개발 환경에서만 true로 설정하세요. 엔티티와 실제 DB를 동기화합니다.
    }),
    CrudModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // {
    //   provide: APP_FILTER,
    //   useClass: SentryGlobalFilter,
    // },
    AuthService,
  ],
})
export class AppModule {}
