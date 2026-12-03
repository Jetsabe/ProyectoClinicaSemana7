import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import jwt from 'jsonwebtoken'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private configService: ConfigService) {}
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest()
    const header = request.headers.authorization

    if (!header || !header.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token no proporcionado')
    }

    try {
      const token = header.split(' ')[1];
      const secret = this.configService.getOrThrow<string>('JWT_SECRET');
      
      request.user = jwt.verify(token, secret);
      return true;
    } catch {
      throw new UnauthorizedException('Token inválido o expirado')
    }
  }
}