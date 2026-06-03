import { useState, useEffect } from 'react';
import { lancheSchema } from '@/schemas/validation';
import { createLanche, updateLanche } from '@/services/api';
import { LancheCombo } from '@/types';

interface LancheFormProps {
  onSuccess: () => void;
  lancheEditando: LancheCombo | null;
  onCancel: () => void;
}

const LancheForm = ({ onSuccess, lancheEditando, onCancel }: LancheFormProps) => {
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    preco: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (lancheEditando) {
      setFormData({
        nome: lancheEditando.nome,
        descricao: lancheEditando.descricao,
        preco: String(lancheEditando.preco),
      });
    } else {
      setFormData({ nome: '', descricao: '', preco: '' });
    }
  }, [lancheEditando]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const dataToValidate = {
      nome: formData.nome,
      descricao: formData.descricao,
      preco: Number(formData.preco),
    };

    const result = lancheSchema.safeParse(dataToValidate);

    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) newErrors[err.path[0] as string] = err.message;
      });
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      if (lancheEditando && lancheEditando.id) {
        await updateLanche({ ...result.data, id: lancheEditando.id } as LancheCombo);
      } else {
        await createLanche(result.data as Omit<LancheCombo, 'id'>);
      }
      setFormData({ nome: '', descricao: '', preco: '' });
      onSuccess();
    } catch (error) {
      console.error('Erro ao salvar lanche:', error);
      alert('Erro ao salvar lanche.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card border-0 shadow-sm bg-light cine-card">
      <div className="card-header cine-card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0 text-danger">
          <i className={`bi ${lancheEditando ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
          {lancheEditando ? 'Editar Lanche' : 'Cadastrar Lanche'}
        </h5>
        {lancheEditando && (
          <button type="button" className="btn btn-sm btn-outline-danger" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label text-secondary fw-bold small">Nome *</label>
              <input
                type="text"
                name="nome"
                className={`form-control ${errors.nome ? 'is-invalid' : ''}`}
                value={formData.nome}
                onChange={handleChange}
                placeholder="Ex: Pipoca Média"
              />
              {errors.nome && <div className="invalid-feedback">{errors.nome}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label text-secondary fw-bold small">Descrição *</label>
              <input
                type="text"
                name="descricao"
                className={`form-control ${errors.descricao ? 'is-invalid' : ''}`}
                value={formData.descricao}
                onChange={handleChange}
                placeholder="Ex: Salgada na manteiga"
              />
              {errors.descricao && <div className="invalid-feedback">{errors.descricao}</div>}
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label text-secondary fw-bold small">Preço (R$) *</label>
              <input
                type="number"
                step="0.01"
                name="preco"
                className={`form-control ${errors.preco ? 'is-invalid' : ''}`}
                value={formData.preco}
                onChange={handleChange}
                placeholder="Ex: 18.50"
              />
              {errors.preco && <div className="invalid-feedback">{errors.preco}</div>}
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-end">
            <button type="submit" className="btn btn-danger px-4" disabled={loading}>
              {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-check-lg me-2"></i>}
              {lancheEditando ? 'Salvar' : 'Cadastrar'}
            </button>
            {lancheEditando && (
              <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default LancheForm;