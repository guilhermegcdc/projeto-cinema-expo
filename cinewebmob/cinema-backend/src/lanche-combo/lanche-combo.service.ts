import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLancheComboDto } from './dto/create-lanche-combo.dto';
import { UpdateLancheComboDto } from './dto/update-lanche-combo.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LancheComboService {
  constructor(private prisma: PrismaService) { }

  create(createLancheComboDto: CreateLancheComboDto) {
    return this.prisma.lancheCombo.create({
      data: createLancheComboDto,
    });
  }

  findAll() {
    return this.prisma.lancheCombo.findMany();
  }

  async findOne(id: string) {
    const lancheCombo = await this.prisma.lancheCombo.findUnique({
      where: { id },
    });

    if (!lancheCombo) throw new NotFoundException('Lanche/Combo não encontrado');
    return lancheCombo;
  }

  async update(id: string, updateLancheComboDto: UpdateLancheComboDto) {
    await this.findOne(id);

    return this.prisma.lancheCombo.update({
      where: { id },
      data: updateLancheComboDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); 
    return this.prisma.lancheCombo.delete({ where: { id } });
  }
}