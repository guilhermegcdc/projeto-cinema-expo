import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // Cria Gêneros
  const acao = await prisma.genero.create({ data: { nome: 'Ação' } });
  const scifi = await prisma.genero.create({ data: { nome: 'Ficção Científica' } });
  
  // Cria Filmes
  const matrix = await prisma.filme.create({
    data: {
      titulo: 'The Matrix',
      duracao: 136,
      classificacaoEtaria: '14 Anos',
      generoId: scifi.id,
    }
  });

  const wick = await prisma.filme.create({
    data: {
      titulo: 'John Wick',
      duracao: 101,
      classificacaoEtaria: '16 Anos',
      generoId: acao.id,
    }
  });

  // Cria Salas
  const sala1 = await prisma.sala.create({ data: { numero: 'Sala 1', capacidade: 30 } });
  const salaVip = await prisma.sala.create({ data: { numero: 'VIP A', capacidade: 20 } });

  // Cria Sessões
  const hoje = new Date();
  hoje.setHours(20, 0, 0, 0);

  const amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);
  amanha.setHours(21, 30, 0, 0);

  await prisma.sessao.create({
    data: {
      data: hoje,
      valorIngresso: 30.0,
      filmeId: matrix.id,
      salaId: sala1.id,
    }
  });

  await prisma.sessao.create({
    data: {
      data: amanha,
      valorIngresso: 50.0,
      filmeId: wick.id,
      salaId: salaVip.id,
    }
  });

  // Cria Lanches
  await prisma.lancheCombo.create({
    data: { nome: 'Pipoca Grande', descricao: 'Balde de pipoca salgada 1000g', preco: 25.0 }
  });
  await prisma.lancheCombo.create({
    data: { nome: 'Refrigerante 500ml', descricao: 'Coca-cola copo 500ml', preco: 12.0 }
  });
  await prisma.lancheCombo.create({
    data: { nome: 'Combo Mágico', descricao: 'Pipoca Grande + 2 Refris', preco: 45.0 }
  });

  console.log('Seed realizado com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
