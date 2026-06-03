import { LancheCombo } from '@/types';
import { deleteLanche } from '@/services/api';

interface LanchesListProps {
  lanches: LancheCombo[];
  onDelete: () => void;
  onEdit: (lanche: LancheCombo) => void;
}

const LanchesList = ({ lanches, onDelete, onEdit }: LanchesListProps) => {
  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este lanche?')) {
      try {
        await deleteLanche(id);
        onDelete();
      } catch (error) {
        console.error('Erro ao deletar lanche:', error);
        alert('Erro ao deletar lanche.');
      }
    }
  };

  if (lanches.length === 0) {
    return (
      <div className="alert alert-light text-center border shadow-sm">
        <i className="bi bi-cup-straw me-2"></i>
        Nenhum lanche cadastrado.
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle shadow-sm cine-table">
        <thead className="bg-danger text-white">
          <tr>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Preço (R$)</th>
            <th className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {lanches.map((lanche) => (
            <tr key={lanche.id}>
              <td className="fw-bold">{lanche.nome}</td>
              <td className="text-secondary">{lanche.descricao}</td>
              <td className="text-danger fw-bold">R$ {lanche.preco.toFixed(2)}</td>
              <td className="text-end">
                <div className="btn-group">
                  <button className="btn btn-outline-secondary btn-sm" onClick={() => onEdit(lanche)}>
                    <i className="bi bi-pencil"></i>
                  </button>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => lanche.id && handleDelete(lanche.id)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LanchesList;