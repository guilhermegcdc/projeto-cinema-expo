import { Test, TestingModule } from '@nestjs/testing';
import { SessaoController } from './sessao.controller';
import { SessaoService } from './sessao.service';
import { PrismaService } from '../prisma/prisma.service';

describe('SessaoController', () => {
  let controller: SessaoController;

  const mockPrismaService = {
    sessao: {
      findMany: jest.fn().mockResolvedValue([]),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    filme: {
      findUnique: jest.fn(),
    },
    sala: {
      findUnique: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SessaoController],
      providers: [
        SessaoService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    controller = module.get<SessaoController>(SessaoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});