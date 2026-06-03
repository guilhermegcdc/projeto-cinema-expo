import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PedidoService {
  constructor(private prisma: PrismaService) { }

  async create(createPedidoDto: CreatePedidoDto) {
    const { ingressoIds = [], lancheIds = [], userId } = createPedidoDto;

    // Proteção básica: não dá pra criar pedido vazio
    if (ingressoIds.length === 0 && lancheIds.length === 0) {
      throw new BadRequestException('O pedido deve conter pelo menos um ingresso ou lanche.');
    }

    let valorTotal = 0;

    // 1. Processa os Ingressos
    if (ingressoIds.length > 0) {
      const ingressos = await this.prisma.ingresso.findMany({
        where: { id: { in: ingressoIds } }
      });

      if (ingressos.length !== ingressoIds.length) {
        throw new NotFoundException('Um ou mais ingressos não foram encontrados.');
      }

      // Garante que o ingresso já não foi comprado em outro pedido
      const ingressoJaVendido = ingressos.find(i => i.pedidoId !== null);
      if (ingressoJaVendido) {
        throw new BadRequestException(`O ingresso com ID ${ingressoJaVendido.id} já pertence a outro pedido.`);
      }

      // REGRA DE NEGÓCIO 3: Somando o valor dos ingressos 
      valorTotal += ingressos.reduce((acc, ingresso) => acc + ingresso.valorPago, 0);
    }

    // 2. Processa os Lanches/Combos
    if (lancheIds.length > 0) {
      const lanches = await this.prisma.lancheCombo.findMany({
        where: { id: { in: lancheIds } }
      });

      if (lanches.length !== lancheIds.length) {
        throw new NotFoundException('Um ou mais lanches/combos não foram encontrados.');
      }

      // REGRA DE NEGÓCIO 3: Somando o valor dos lanches ao total 
      valorTotal += lanches.reduce((acc, lanche) => acc + lanche.preco, 0);
    }

    // 3. Cria o pedido no banco com o valorTotal calculado automaticamente
    return this.prisma.pedido.create({
      data: {
        valorTotal,
        userId: userId || null,
        // Conecta os relacionamentos que você definiu no Prisma!
        ingressos: {
          connect: ingressoIds.map(id => ({ id }))
        },
        lanches: {
          connect: lancheIds.map(id => ({ id }))
        }
      },
      include: {
        ingressos: true,
        lanches: true,
      }
    });
  }

  findAll() {
    return this.prisma.pedido.findMany({
      include: { ingressos: true, lanches: true } // Traz os itens populados
    });
  }

  async findOne(id: string) {
    const pedido = await this.prisma.pedido.findUnique({
      where: { id },
      include: { ingressos: true, lanches: true }
    });

    if (!pedido) throw new NotFoundException('Pedido não encontrado');
    return pedido;
  }

  async findByUser(userId: string) {
    return this.prisma.pedido.findMany({
      where: { userId },
      include: {
        ingressos: { include: { sessao: { include: { filme: true, sala: true } } } },
        lanches: true,
      },
      orderBy: { dataHora: 'desc' },
    });
  }
}