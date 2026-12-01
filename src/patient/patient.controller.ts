import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe, NotFoundException, Patch } from '@nestjs/common';
import { PatientService } from './patient.service.js';
import { CreatePatientDto } from './dto/create-patient.dto.js';
import { UpdatePatientDto } from './dto/update-patient.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorator/roles.decorator.js';
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'

@ApiBearerAuth()
@Controller('patient')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('RECEPTION')
export class PatientsController {
  
  
}

@Controller('patient')
@ApiTags('patient')
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @ApiOperation({ summary: 'Lista todos los pacientes' })
  @Get()
  findAll() {
    return this.patientService.findAll();
  }

 @ApiOperation({ summary: 'Pacientes por Id' })
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.patientService.findOne(id);
    
  }
@ApiOperation({ summary: 'Crear un nuevo paciente' })
  @Post()
  create(@Body() createPatientDto: CreatePatientDto) {
 return this.patientService.create(createPatientDto);
  }
@ApiOperation({ summary: 'Actualizar un paciente' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePatientDto: UpdatePatientDto, 
  ) {
   
    return this.patientService.update(id, updatePatientDto);
  }
@ApiOperation({ summary: 'Eliminar un paciente' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.patientService.remove(id);
  }
}