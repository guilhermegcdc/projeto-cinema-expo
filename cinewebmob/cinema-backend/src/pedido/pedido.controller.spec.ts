import { Test, TestingModule } from '@nestjs/testing';
import { PedidoController } from './pedido.controller';
import { PedidoService } from './pedido.service';
import { PrismaService } from '../prisma/prisma.service';

describe('PedidoController', () => {
  let controller: PedidoController;

  const mockPrismaService = {
    pedido: { findMany: jest.fn(), findUnique: jest.fn(), create: jest.fn() },
    ingresso: { findMany: jest.fn() },
    lancheCombo: { findMany: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PedidoController],
      providers: [
        PedidoService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    controller = module.get<PedidoController>(PedidoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});