import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service.js';
import { PatientService } from '../patient/patient.service.js';

@Injectable()
export class AgendaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly patientService: PatientService
  ) {}

  async create(data: { idPatient: number; 
  idDoctor: number; 
  idSpecialty: number; 
  appointment: Date; }) {
    const patient = await this.patientService.findOne(data.idPatient)
    if (!patient) throw new NotFoundException('El paciente no existe')

    return this.prisma.agenda.create({ data })
  }

  findAll() {
    return this.prisma.agenda.findMany()
  }
}