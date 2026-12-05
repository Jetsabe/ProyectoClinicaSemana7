import { AgendaService } from "./agenda.service.js"
import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorator/roles.decorator.js';
import { CreateAppointmentDto } from "./dto/create-agenda.dto.js";


@ApiTags('Agenda')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('Agenda')

export class AgendaController {
  constructor(private readonly agendaService: AgendaService) {}

  @Roles('RECEPTION','MANAGEMENT')
@ApiOperation({ summary: 'Crear cita' })
  @Post()
  create(@Body() createAppointmentDto: CreateAppointmentDto) {
    return this.agendaService.create(createAppointmentDto);
  }
  @Roles('RECEPTION', 'MANAGEMENT')
@ApiOperation({ summary: 'Obtener todas las citas' })
  @Get()
  findAll() {
    return this.agendaService.findAll()
  }
}