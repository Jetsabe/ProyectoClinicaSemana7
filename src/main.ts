import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common'
import { PrismaExceptionFilter } from './prisma/prisma-exception.filter.js'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { LoggingInterceptor } from './common/logging.interceptor.js';




async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
   app.useGlobalFilters(new PrismaExceptionFilter())
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true,forbidNonWhitelisted: true }))
  app.useGlobalInterceptors(new LoggingInterceptor())
 
  await app.listen(process.env.PORT ?? 3000);
  const config = new DocumentBuilder()
  .setTitle('Clínica Salud Integral')
  .setDescription('API de la clínica, migrada a NestJS')
  .setVersion('1.0')
  .addBearerAuth()
  .build()
  const document = SwaggerModule.createDocument(app, config)
SwaggerModule.setup('api/docs', app, document)
}
await bootstrap();
