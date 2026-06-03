import { Test, TestingModule } from '@nestjs/testing';
import { PedidoService } from './pedido.service';
import { PrismaService } from '../prisma/prisma.service';

describe('PedidoService', () => {
  let service: PedidoService;

  const mockPrismaService = {
    pedido: { findMany: jest.fn(), findUnique: jest.fn(), create: jest.fn() },
    ingresso: { findMany: jest.fn() },
    lancheCombo: { findMany: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PedidoService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<PedidoService>(PedidoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});