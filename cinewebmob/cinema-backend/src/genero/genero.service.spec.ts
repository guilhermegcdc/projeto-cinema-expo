import { Test, TestingModule } from '@nestjs/testing';
import { GeneroService } from './genero.service';
import { PrismaService } from '../prisma/prisma.service';

describe('GeneroService', () => {
  let service: GeneroService;

  const mockPrismaService = {
    genero: {
      findMany: jest.fn().mockResolvedValue([]),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GeneroService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<GeneroService>(GeneroService);
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });
});