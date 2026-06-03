import { Test, TestingModule } from '@nestjs/testing';
import { IngressoService } from './ingresso.service';
import { PrismaService } from '../prisma/prisma.service';

describe('IngressoService', () => {
  let service: IngressoService;

  const mockPrismaService = {
    ingresso: { findMany: jest.fn(), findUnique: jest.fn(), create: jest.fn(), count: jest.fn() },
    sessao: { findUnique: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IngressoService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<IngressoService>(IngressoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});