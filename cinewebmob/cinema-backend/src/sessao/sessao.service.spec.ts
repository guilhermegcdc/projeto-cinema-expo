import { Test, TestingModule } from '@nestjs/testing';
import { SessaoService } from './sessao.service';
import { PrismaService } from '../prisma/prisma.service';

describe('SessaoService', () => {
  let service: SessaoService;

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
      providers: [
        SessaoService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<SessaoService>(SessaoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});