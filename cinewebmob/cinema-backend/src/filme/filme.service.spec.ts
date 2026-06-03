import { Test, TestingModule } from '@nestjs/testing';
import { FilmeService } from './filme.service';
import { PrismaService } from '../prisma/prisma.service';

describe('FilmeService', () => {
  let service: FilmeService;

  // Mock do Prisma, agora incluindo a tabela filme e a tabela genero (porque o service do filme checa se o gênero existe)
  const mockPrismaService = {
    filme: {
      findMany: jest.fn().mockResolvedValue([]),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    genero: {
      findUnique: jest.fn(),
    }
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FilmeService,
        {
          provide: PrismaService,
          useValue: mockPrismaService, // Injetando o mock
        },
      ],
    }).compile();

    service = module.get<FilmeService>(FilmeService);
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });
});