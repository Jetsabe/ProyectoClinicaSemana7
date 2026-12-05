import { Controller, 
  Get, 
  Post, 
  Body, 
  Param,
Delete, 
ParseIntPipe,
Patch} from '@nestjs/common'
import { DoctorService } from './doctor.service.js';
import { CreateDoctorDto } from './dto/create-doctor.dto.js';
import { UpdateDoctorDto } from './dto/update-doctor.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorator/roles.decorator.js';
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'



@ApiTags('Doctor')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('Doctor')


export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Roles('RECEPTION', 'MANAGEMENT')
  @ApiOperation({ summary: 'Lista todos los doctores' })
  @Get()
  findAll() {
    return this.doctorService.findAll();
  }
 @Roles('RECEPTION', 'MANAGEMENT')
    @ApiOperation({ summary: 'Lista de los doctores por ID' })
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.doctorService.findOne(id);
    
  }
  @Roles('MANAGEMENT')
    @ApiOperation({ summary: 'Crear doctores' })
  @Post()
  create(@Body() createDoctorDto: CreateDoctorDto) {
    return this.doctorService.create(createDoctorDto);
  }
  @Roles('MANAGEMENT')
    @ApiOperation({ summary: 'Actualizar doctores' })
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() UpdateDoctorDto: UpdateDoctorDto) {
    return this.doctorService.update(id, UpdateDoctorDto);
  }
   @Roles('MANAGEMENT')
     @ApiOperation({ summary: 'Eliminar doctor' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.doctorService.remove(id);
  }
} 