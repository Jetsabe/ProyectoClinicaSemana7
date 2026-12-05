import { PartialType } from '@nestjs/swagger';
import { CreateSpecialtyDto } from './create-specialty.js';

export class UpdateSpecialtyDto extends PartialType(CreateSpecialtyDto) {}
