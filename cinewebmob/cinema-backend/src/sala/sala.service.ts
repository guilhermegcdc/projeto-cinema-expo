import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SalaService {
  constructor(private prisma: PrismaService) { }

  async create(createSalaDto: CreateSalaDto) {
    // Regra de negócio: Verificar se o número da sala já está em uso (deve ser único)
    const salaExiste = await this.prisma.sala.findUnique({
      where: { numero: createSalaDto.numero },
    });

    if (salaExiste) {
      throw new ConflictException('Já existe uma sala com esse número!');
    }

    return this.prisma.sala.create({
      data: createSalaDto,
    });
  }

  findAll() {
    return this.prisma.sala.findMany();
  }

  async findOne(id: string) {
    const sala = await this.prisma.sala.findUnique({
      where: { id },
    });
    if (!sala) throw new NotFoundException('Sala não encontrada');
    return sala;
  }

  async update(id: string, updateSalaDto: UpdateSalaDto) {
    await this.findOne(id); // Garante que a sala existe

    // Se estiver tentando mudar o número, verifica se o novo já existe em outra sala
    if (updateSalaDto.numero) {
      const salaExiste = await this.prisma.sala.findUnique({
        where: { numero: updateSalaDto.numero },
      });
      if (salaExiste && salaExiste.id !== id) {
        throw new ConflictException('Já existe outra sala com esse número!');
      }
    }

    return this.prisma.sala.update({
      where: { id },
      data: updateSalaDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Garante que existe antes de deletar
    return this.prisma.sala.delete({ where: { id } });
  }
}