import { Injectable, UnauthorizedException } from '@nestjs/common'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { PrismaService } from '../prisma/prisma.service.js'
import { RegisterDto } from './dto/register.dto.js'
import { LoginDto } from './dto/login.dto.js'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService,
    private readonly configService: ConfigService
  ) {}

  async register(data: RegisterDto) {
    const passwordHash = await bcrypt.hash(data.password, 10)
    return this.prisma.user.create({
      data: { ...data, password: passwordHash, role: data.role ?? 'RECEPTION', },
      select: { id: true, email: true, role: true }
    })
  }

  async login(data: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email:data.email } })
    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new UnauthorizedException('Credenciales inválidas')
    }
    const payload = { sub: user.id, email: user.email, role: user.role };
    const token = jwt.sign(payload, this.configService.getOrThrow<string>('JWT_SECRET'), { expiresIn: '8h' })
    
    return { token }
  }
  }