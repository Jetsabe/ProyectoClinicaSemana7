import { PartialType } from '@nestjs/swagger';
import { CreateAppointmentDto } from './create-agenda.dto.js';

export class UpdateAppointmentDto extends PartialType(CreateAppointmentDto) {}
