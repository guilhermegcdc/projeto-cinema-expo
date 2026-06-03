export interface Genero {
  id?: string;
  nome: string;
}

export interface Filme {
  id?: string;
  titulo: string;
  classificacaoEtaria: string;
  duracao: number;
  generoId: string;
  genero?: Genero;
}

export interface Sala {
  id?: string;
  numero: string;
  capacidade: number;
}

export interface Sessao {
  id?: string;
  filmeId: string;
  salaId: string;
  data: string;
  valorIngresso: number;
  filme?: Filme;
  sala?: Sala;
}

export interface Ingresso {
  id?: string;
  sessaoId: string;
  tipo: 'inteira' | 'meia';
  valorPago: number;
}

export interface LancheCombo {
  id?: string;
  nome: string;
  descricao: string;
  preco: number;
}

export interface Pedido {
  id?: string;
  ingressoIds: string[];
  lancheIds: string[];
  valorTotal: number;
}

export interface SessaoComDetalhes extends Sessao {
  filme?: Filme;
  sala?: Sala;
}