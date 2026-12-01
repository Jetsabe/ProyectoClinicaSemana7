import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';
import { AppointmentStatus } from '../../generated/prisma/enums.js'; 

export class CreateAppointmentDto {
  @ApiProperty({ example: '2026-12-05T14:30:00Z' })
  @IsDateString()
  @IsNotEmpty()
  appointment: string;

   @ApiProperty({ enum: AppointmentStatus, example: 'PROGRAMADA', required: false })
  @IsEnum(AppointmentStatus)
  @IsOptional()
  status?: AppointmentStatus;
  
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  idDoctor: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  idPatient: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  idSpecialty: number;
}
