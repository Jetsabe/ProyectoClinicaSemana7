import { Module } from '@nestjs/common';
import { SpecialtyController } from './specialty.controller.js';
import { SpecialtyService } from './specialty.service.js';
import { DoctorModule } from '../src/doctor/doctor.module.js';

@Module({
  imports: [DoctorModule],
  controllers: [SpecialtyController],
  providers: [SpecialtyService],
  exports: [SpecialtyService],
})
export class SpecialtyModule {}
