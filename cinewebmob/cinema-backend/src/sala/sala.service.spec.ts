import { Test, TestingModule } from '@nestjs/testing';
import { SalaService } from './sala.service';
import { PrismaService } from '../prisma/prisma.service';

describe('SalaService', () => {
  let service: SalaService;

  const mockPrismaService = {
    sala: {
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
        SalaService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<SalaService>(SalaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});