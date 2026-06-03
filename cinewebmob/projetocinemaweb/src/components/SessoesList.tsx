import { useState } from 'react';
import { Sessao, SessaoComDetalhes } from '@/types';
import { deleteSessao } from '@/services/api';
import PedidoModal from './PedidoModal';

interface SessoesListProps {
  sessoes: Sessao[];
  onDelete: () => void;
  onEdit: (sessao: Sessao) => void;
}

const SessoesList = ({ sessoes, onDelete, onEdit }: SessoesListProps) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSessao, setSelectedSessao] = useState<SessaoComDetalhes | null>(null);

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta sessão?')) {
      try {
        await deleteSessao(id);
        onDelete();
      } catch (error) {
        console.error('Erro ao deletar sessão:', error);
        alert('Erro ao deletar sessão.');
      }
    }
  };

  const handleVenderIngresso = (sessao: SessaoComDetalhes) => {
    setSelectedSessao(sessao);
    setModalOpen(true);
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (sessoes.length === 0) {
    return (
      <div className="alert alert-light text-center border shadow-sm">
        <i className="bi bi-calendar-x me-2"></i>
        Nenhuma sessão agendada. Agende uma sessão usando o formulário acima.
      </div>
    );
  }

  return (
    <>
      <div className="table-responsive">
        <table className="table table-hover align-middle shadow-sm cine-table">
          <thead className="bg-danger text-white">
            <tr>
              <th><i className="bi bi-film me-1"></i>Filme</th>
              <th><i className="bi bi-door-open me-1"></i>Sala</th>
              <th><i className="bi bi-calendar me-1"></i>Data/Horário</th>
              <th><i className="bi bi-ticket me-1"></i>Ingresso</th>
              <th className="text-end">Ações</th>
            </tr>
          </thead>
          <tbody>
            {(sessoes as SessaoComDetalhes[]).map((sessao) => (
              <tr key={sessao.id}>
                <td>
                  <span className="text-danger fw-bold">
                    {sessao.filme?.titulo || `Filme ID: ${sessao.filmeId}`}
                  </span>
                  {sessao.filme && (
                    <small className="d-block text-secondary">
                      {sessao.filme.genero?.nome} • {sessao.filme.duracao} min
                    </small>
                  )}
                </td>
                <td>
                  <span className="badge bg-secondary">
                    {sessao.sala?.numero || sessao.salaId}
                  </span>
                  {sessao.sala && (
                    <small className="d-block text-secondary">
                      {sessao.sala.capacidade} lugares
                    </small>
                  )}
                </td>
                <td>
                  <i className="bi bi-clock me-1 text-danger"></i>
                  {formatDateTime(sessao.data)}
                </td>
                <td>
                  <span className="text-success fw-bold">
                    R$ {sessao.valorIngresso?.toFixed(2)}
                  </span>
                </td>
                <td className="text-end">
                  <div className="btn-group">
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleVenderIngresso(sessao)}
                    >
                      <i className="bi bi-ticket-perforated me-1"></i>
                      Vender
                    </button>
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => onEdit(sessao)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => sessao.id && handleDelete(sessao.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PedidoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        sessao={selectedSessao}
      />
    </>
  );
};

export default SessoesList;