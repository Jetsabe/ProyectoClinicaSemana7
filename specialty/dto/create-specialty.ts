import { ApiProperty} from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString
} from 'class-validator';



export class CreateSpecialtyDto {
  @ApiProperty ({example: 'Pediatria'})
  @IsString()
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  nameSpecialty!: string
   }