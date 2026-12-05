import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common'
import { PrismaExceptionFilter } from './prisma/prisma-exception.filter.js'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { LoggingInterceptor } from './common/logging.interceptor.js';
import { ConfigService } from '@nestjs/config';




async function bootstrap() {
  
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
   app.useGlobalFilters(new PrismaExceptionFilter())
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true,forbidNonWhitelisted: true }))
  app.useGlobalInterceptors(new LoggingInterceptor())
 

  const config = new DocumentBuilder()
  .setTitle('Clínica Salud Integral')
  .setDescription('API de la clínica, migrada a NestJS')
  .setVersion('1.0')
  .addBearerAuth()
  .build()
  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
    customJsStr: `
      setInterval(() => {
        const authData = localStorage.getItem('authorized');
        const topbar = document.querySelector('.topbar-wrapper');
        if (!topbar) return;

        let badge = document.getElementById('user-role-badge');
        if (!badge) {
          badge = document.createElement('span');
          badge.id = 'user-role-badge';
          badge.style.cssText = 'color: #fff; background: #49cc90; padding: 6px 12px; border-radius: 4px; font-weight: bold; margin-left: 15px; font-family: sans-serif; font-size: 13px;';
          topbar.appendChild(badge);
        }

        if (authData) {
          try {
            const parsed = JSON.parse(authData);
            const firstKey = Object.keys(parsed)[0];
            const token = parsed[firstKey]?.value;
            if (token) {
              const payload = JSON.parse(atob(token.split('.')[1]));
              badge.innerText = '👤 ' + (payload.email || 'Usuario') + ' | Rol: ' + (payload.role || 'N/A');
              badge.style.background = '#49cc90';
              return;
            }
          } catch (e) {}
        }
        badge.innerText = '🔒 Sin sesión';
        badge.style.background = '#f93e3e';
      }, 1000);
    `,
  });
const configService = app.get(ConfigService);
  await app.listen(configService.get<number>('PORT') ?? 3000);
}
await bootstrap();
