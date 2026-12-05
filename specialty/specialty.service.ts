import { Injectable } from '@nestjs/common';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { CreateSpecialtyDto } from './dto/create-specialty.js';
import { UpdateSpecialtyDto } from './dto/update-specialty.js';

@Injectable()
export class SpecialtyService {
  constructor(private readonly prisma: PrismaService) {} 

  create(data: CreateSpecialtyDto) {
    return this.prisma.specialty.create({ data }); 
  }

  findAll() {
    return this.prisma.specialty.findMany();
  }
  findById(id: number) {
    return this.prisma.specialty.findUnique({
        where : {id},
    });
  }

    delete(id: number) {
    return this.prisma.specialty.delete({
      where: { id },
    });
  }

   update(id: number, data: UpdateSpecialtyDto){
    return this.prisma.specialty.update({
        where: { id },
        data,
    })
   } 
 }
