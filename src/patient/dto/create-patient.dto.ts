import { IsDateString, IsEmail, IsNotEmpty, IsString } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'


export class CreatePatientDto {
  @ApiProperty({example: 'Maria'})
  @IsString()
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  name!: string
  
  @ApiProperty({example: 'maria@gmail.com'})
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  email!: string

  @ApiProperty({example: '1992-04-10'})
  @IsDateString({}, { message: 'La fecha debe ser una fecha válida' })
  dateBirth!: Date

  @ApiProperty({example: '+5124591234'})
  @IsString()
  phone!: string
}


