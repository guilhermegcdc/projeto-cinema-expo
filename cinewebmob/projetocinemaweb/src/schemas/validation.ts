import { z } from 'zod';

export const generoSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
});

export const filmeSchema = z.object({
  titulo: z.string().min(1, 'Título é obrigatório'),
  classificacaoEtaria: z.string().min(1, 'Classificação é obrigatória'),
  duracao: z.number().positive('Duração deve ser maior que 0'),
  generoId: z.string().min(1, 'Gênero é obrigatório'),
});

export const salaSchema = z.object({
  numero: z.string().min(1, 'Número da sala é obrigatório'),
  capacidade: z.number().int().positive('Capacidade deve ser maior que 0'),
});

export const sessaoSchema = z.object({
  filmeId: z.string().min(1, 'Selecione um filme'),
  salaId: z.string().min(1, 'Selecione uma sala'),
  valorIngresso: z.number().positive('Valor do ingresso deve ser maior que 0'),
  data: z.string().refine((val) => {
    const selectedDate = new Date(val);
    const now = new Date();
    return selectedDate > now;
  }, 'A data não pode ser retroativa'),
});

export const lancheSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  descricao: z.string().min(5, 'Descrição deve ter no mínimo 5 caracteres'),
  preco: z.number().positive('Valor deve ser positivo'),
});

// Tipos inferidos
export type GeneroFormData = z.infer<typeof generoSchema>;
export type FilmeFormData = z.infer<typeof filmeSchema>;
export type SalaFormData = z.infer<typeof salaSchema>;
export type SessaoFormData = z.infer<typeof sessaoSchema>;
export type LancheFormData = z.infer<typeof lancheSchema>;