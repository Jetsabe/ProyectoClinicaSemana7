import { SpecialtyService } from './specialty.service.js';
import { Controller, Get, Post, Body, Delete, Param, ParseIntPipe, Patch} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../src/auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../src/auth/guard/roles.guard.js';
import { Roles } from '../src/auth/decorator/roles.decorator.js';
import { CreateSpecialtyDto } from './dto/create-specialty.js';
import { UpdateSpecialtyDto } from './dto/update-specialty.js';


@ApiTags('Specialty')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('Specialty')

export class SpecialtyController {
  constructor(private readonly specialtyService: SpecialtyService) {}

  @Roles('MANAGEMENT')
@ApiOperation({ summary: 'Crear una especialidad' })
  @Post()
  create(@Body() CreateSpecialtyDto: CreateSpecialtyDto) {
    return this.specialtyService.create(CreateSpecialtyDto);
  }
  @Roles('RECEPTION', 'MANAGEMENT')
@ApiOperation({ summary: 'Obtener todas las especialidades' })
  @Get()
  findAll() {
    return this.specialtyService.findAll()
  }
  @Roles('RECEPTION', 'MANAGEMENT')
  @ApiOperation({ summary: 'Obtener especialidad por ID' })
  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) { 
    return this.specialtyService.findById(id);
  }

  @Roles('MANAGEMENT')
  @ApiOperation({ summary: 'Actualizar especialidad' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSpecialtyDto: UpdateSpecialtyDto,
  ) {
    return this.specialtyService.update(id, updateSpecialtyDto);
  }

  @Roles('MANAGEMENT')
  @ApiOperation({ summary: 'Eliminar especialidad' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.specialtyService.delete(id);
  }
}