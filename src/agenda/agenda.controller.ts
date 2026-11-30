import { AgendaService } from "./agenda.service.js"
import { Controller, Get, Post, Body } from '@nestjs/common';


@Controller('Agenda')
export class AgendaController {
  constructor(private readonly agendaService: AgendaService) {}

  @Post()
  create(@Body() body: any) {
    return this.agendaService.create(body)
  }

  @Get()
  findAll() {
    return this.agendaService.findAll()
  }
}