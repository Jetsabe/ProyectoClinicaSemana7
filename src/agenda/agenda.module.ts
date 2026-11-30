import { Module } from '@nestjs/common';
import { PatientModule } from '../patient/patient.module.js';
import { AgendaController } from './agenda.controller.js';
import { AgendaService } from './agenda.service.js';

import { PatientController } from '../patient/patient.controller.js';

@Module({
  imports: [PatientModule],
  controllers: [AgendaController],
  providers: [AgendaService]
})
export class AgendaModule {}
