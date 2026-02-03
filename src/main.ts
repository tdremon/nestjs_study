import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
// Import with `const Sentry = require("@sentry/nestjs");` if you are using CJS
// import * as Sentry from "@sentry/nestjs"
import { ValidationPipe } from '@nestjs/common'; // ValidationPipe 추가
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'; // Swagger 관련 모듈 추가

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Sentry.init({
  //   dsn: "https://c2c2942935a5c4d3dacaf9a14bcd4aa5@server-sentry.project-dw.com/3",
  //   // dsn: "https://49e81587a7d66c188d6cf38573d6de1b@server-sentry.project-dw.com/4",

  //   // Tracing
  //   tracesSampleRate: 1.0, //  Capture 100% of the transactions
  // });

  // class-validator를 사용하기 위한 전역 파이프 설정
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // --- Swagger 설정 ---
  const config = new DocumentBuilder()
    .setTitle('CRUD API 명세')
    .setDescription('NestJS를 이용한 기본적인 CRUD API 개발')
    .setVersion('1.0')
    .addTag('crud') // API 그룹을 위한 태그
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document); // 'api-docs' 경로에 Swagger UI 생성

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
