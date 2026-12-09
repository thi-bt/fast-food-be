import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { TransformInterceptor } from './interceptors/response.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // loại bỏ các fields thừa trong params và database (create/update)
      forbidNonWhitelisted: false, // báo lỗi các fields thừa trong params (create/update)
      transform: true, // chuyển payload -> instance của DTO
      transformOptions: { enableImplicitConversion: false }, // cho phép tranform dữ liệu của fields
    }),
  );
  app.useGlobalInterceptors(new TransformInterceptor());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
