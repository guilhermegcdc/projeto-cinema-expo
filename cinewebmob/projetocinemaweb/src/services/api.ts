import axios from 'axios';
import { Filme, Sala, Sessao, LancheCombo, Pedido, Genero, Ingresso } from '@/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
});

// --- GENEROS ---
export const getGeneros = () => api.get<Genero[]>('/genero');
export const getGeneroById = (id: string) => api.get<Genero>(`/genero/${id}`);
export const createGenero = (genero: Omit<Genero, 'id'>) => api.post<Genero>('/genero', genero);
export const updateGenero = (genero: Genero) => api.patch<Genero>(`/genero/${genero.id}`, genero);
export const deleteGenero = (id: string) => api.delete(`/genero/${id}`);

// --- FILMES ---
export const getFilmes = () => api.get<Filme[]>('/filme');
export const getFilmeById = (id: string) => api.get<Filme>(`/filme/${id}`);
export const createFilme = (filme: Omit<Filme, 'id' | 'genero'>) => api.post<Filme>('/filme', filme);
export const updateFilme = (filme: Filme) => api.patch<Filme>(`/filme/${filme.id}`, filme);
export const deleteFilme = (id: string) => api.delete(`/filme/${id}`);

// --- SALAS ---
export const getSalas = () => api.get<Sala[]>('/sala');
export const getSalaById = (id: string) => api.get<Sala>(`/sala/${id}`);
export const createSala = (sala: Omit<Sala, 'id'>) => api.post<Sala>('/sala', sala);
export const updateSala = (sala: Sala) => api.patch<Sala>(`/sala/${sala.id}`, sala);
export const deleteSala = (id: string) => api.delete(`/sala/${id}`);

// --- SESSÕES ---
export const getSessoes = () => api.get<Sessao[]>('/sessao');
export const getSessaoById = (id: string) => api.get<Sessao>(`/sessao/${id}`);
export const createSessao = (sessao: Omit<Sessao, 'id' | 'filme' | 'sala'>) => api.post<Sessao>('/sessao', sessao);
export const updateSessao = (sessao: Sessao) => api.patch<Sessao>(`/sessao/${sessao.id}`, sessao);
export const deleteSessao = (id: string) => api.delete(`/sessao/${id}`);

// --- INGRESSOS ---
export const createIngresso = (ingresso: Omit<Ingresso, 'id'>) => api.post<Ingresso>('/ingresso', ingresso);
export const getIngressos = () => api.get<Ingresso[]>('/ingresso');

// --- LANCHES ---
export const getLanches = () => api.get<LancheCombo[]>('/lanche-combo');
export const getLancheById = (id: string) => api.get<LancheCombo>(`/lanche-combo/${id}`);
export const createLanche = (lanche: Omit<LancheCombo, 'id'>) => api.post<LancheCombo>('/lanche-combo', lanche);
export const updateLanche = (lanche: LancheCombo) => api.patch<LancheCombo>(`/lanche-combo/${lanche.id}`, lanche);
export const deleteLanche = (id: string) => api.delete(`/lanche-combo/${id}`);

// --- PEDIDOS ---
export const createPedido = (pedido: Omit<Pedido, 'id' | 'valorTotal'>) => api.post<Pedido>('/pedido', pedido);
export const getPedidos = () => api.get<Pedido[]>('/pedido');
export const getPedidoById = (id: string) => api.get<Pedido>(`/pedido/${id}`);