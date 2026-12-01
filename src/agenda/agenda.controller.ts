import { AgendaService } from "./agenda.service.js"
import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'



@ApiBearerAuth()
@Controller('Agenda')
@ApiTags('Agenda')
export class AgendaController {
  constructor(private readonly agendaService: AgendaService) {}
@ApiOperation({ summary: 'Crear cita' })
  @Post()
  create(@Body() body: any) {
    return this.agendaService.create(body)
  }
@ApiOperation({ summary: 'Obetener todas las citas' })
  @Get()
  findAll() {
    return this.agendaService.findAll()
  }
}