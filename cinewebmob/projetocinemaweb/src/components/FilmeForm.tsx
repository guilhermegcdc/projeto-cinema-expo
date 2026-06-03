import { useState, useEffect } from 'react';
import { filmeSchema } from '@/schemas/validation';
import { createFilme, updateFilme, getGeneros } from '@/services/api';
import { Filme, Genero } from '@/types';

interface FilmeFormProps {
  onSuccess: () => void;
  filmeEditando: Filme | null;
  onCancel: () => void;
}

const FilmeForm = ({ onSuccess, filmeEditando, onCancel }: FilmeFormProps) => {
  const [formData, setFormData] = useState({
    titulo: '',
    classificacaoEtaria: '',
    duracao: '',
    generoId: '',
  });
  const [generos, setGeneros] = useState<Genero[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadGeneros = async () => {
      try {
        const res = await getGeneros();
        setGeneros(res.data);
      } catch (err) {
        console.error('Erro ao carregar gêneros:', err);
      }
    };
    loadGeneros();
  }, []);

  useEffect(() => {
    if (filmeEditando) {
      setFormData({
        titulo: filmeEditando.titulo,
        classificacaoEtaria: filmeEditando.classificacaoEtaria,
        duracao: String(filmeEditando.duracao),
        generoId: filmeEditando.generoId,
      });
    } else {
      setFormData({ titulo: '', classificacaoEtaria: '', duracao: '', generoId: '' });
    }
  }, [filmeEditando]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const dataToValidate = {
      ...formData,
      duracao: Number(formData.duracao),
    };

    const result = filmeSchema.safeParse(dataToValidate);

    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          newErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      if (filmeEditando && filmeEditando.id) {
        await updateFilme({ ...result.data, id: filmeEditando.id } as Filme);
      } else {
        await createFilme(result.data);
      }

      setFormData({ titulo: '', classificacaoEtaria: '', duracao: '', generoId: '' });
      onSuccess();
    } catch (error) {
      console.error('Erro ao salvar filme:', error);
      alert('Erro ao salvar filme. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card border-0 shadow-sm bg-light cine-card">
      <div className="card-header cine-card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0 text-danger">
          <i className={`bi ${filmeEditando ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
          {filmeEditando ? 'Editar Filme' : 'Cadastrar Filme'}
        </h5>
        {filmeEditando && (
          <button type="button" className="btn btn-sm btn-outline-danger" onClick={onCancel}>
            Cancelar Edição
          </button>
        )}
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label text-secondary fw-bold small">Título *</label>
              <input
                type="text"
                name="titulo"
                className={`form-control ${errors.titulo ? 'is-invalid' : ''}`}
                value={formData.titulo}
                onChange={handleChange}
                placeholder="Digite o título do filme"
              />
              {errors.titulo && <div className="invalid-feedback">{errors.titulo}</div>}
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label text-secondary fw-bold small">Duração (min) *</label>
              <input
                type="number"
                name="duracao"
                className={`form-control ${errors.duracao ? 'is-invalid' : ''}`}
                value={formData.duracao}
                onChange={handleChange}
                placeholder="Ex: 120"
              />
              {errors.duracao && <div className="invalid-feedback">{errors.duracao}</div>}
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label text-secondary fw-bold small">Classificação *</label>
              <select
                name="classificacaoEtaria"
                className={`form-select ${errors.classificacaoEtaria ? 'is-invalid' : ''}`}
                value={formData.classificacaoEtaria}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Livre">Livre</option>
                <option value="10">10 anos</option>
                <option value="12">12 anos</option>
                <option value="14">14 anos</option>
                <option value="16">16 anos</option>
                <option value="18">18 anos</option>
              </select>
              {errors.classificacaoEtaria && <div className="invalid-feedback">{errors.classificacaoEtaria}</div>}
            </div>
          </div>

          <div className="row">
            <div className="col-md-12 mb-3">
              <label className="form-label text-secondary fw-bold small">Gênero *</label>
              <select
                name="generoId"
                className={`form-select ${errors.generoId ? 'is-invalid' : ''}`}
                value={formData.generoId}
                onChange={handleChange}
              >
                <option value="">Selecione um gênero...</option>
                {generos.map((g) => (
                  <option key={g.id} value={g.id}>{g.nome}</option>
                ))}
              </select>
              {errors.generoId && <div className="invalid-feedback">{errors.generoId}</div>}
              {generos.length === 0 && (
                <small className="text-warning">
                  <i className="bi bi-exclamation-triangle me-1"></i>
                  Nenhum gênero cadastrado. <a href="/generos">Cadastre um gênero primeiro.</a>
                </small>
              )}
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-end">
            <button type="submit" className="btn btn-danger px-4" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Salvando...
                </>
              ) : (
                <>
                  <i className="bi bi-check-lg me-2"></i>
                  {filmeEditando ? 'Salvar Alterações' : 'Cadastrar Filme'}
                </>
              )}
            </button>
            {filmeEditando && (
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

export default FilmeForm;