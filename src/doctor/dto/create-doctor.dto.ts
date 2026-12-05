import { IsEmail, IsNotEmpty, IsNumber, IsString } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger';


export class CreateDoctorDto {
  @ApiProperty ({example: 'Laura Fernandez'})
  @IsString()
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  name!: string
  
  @ApiProperty ({example: '3004563451'})
  @IsString()
  phone!: string

  @ApiProperty ({example: 'lauradoc@clinica.com'})
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  email!: string

  @ApiProperty ({example: '1'})
  @IsNumber({}, { message: 'El id debe ser un id válido' })
  idSpecialty!: number

 
}
