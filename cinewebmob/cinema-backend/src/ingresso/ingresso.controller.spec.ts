import { Test, TestingModule } from '@nestjs/testing';
import { IngressoController } from './ingresso.controller';
import { IngressoService } from './ingresso.service';
import { PrismaService } from '../prisma/prisma.service';

describe('IngressoController', () => {
  let controller: IngressoController;

  const mockPrismaService = {
    ingresso: { findMany: jest.fn(), findUnique: jest.fn(), create: jest.fn(), count: jest.fn() },
    sessao: { findUnique: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IngressoController],
      providers: [
        IngressoService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    controller = module.get<IngressoController>(IngressoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});