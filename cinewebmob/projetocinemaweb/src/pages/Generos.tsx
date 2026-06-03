import { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Genero } from '@/types';
import { getGeneros, createGenero, updateGenero, deleteGenero } from '@/services/api';

const Generos = () => {
  const [generos, setGeneros] = useState<Genero[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ nome: '' });
  const [editando, setEditando] = useState<Genero | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const loadGeneros = async () => {
    try {
      setLoading(true);
      const res = await getGeneros();
      setGeneros(res.data);
    } catch (err) {
      console.error('Erro ao carregar gêneros:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGeneros();
  }, []);

  useEffect(() => {
    if (editando) {
      setFormData({ nome: editando.nome });
    } else {
      setFormData({ nome: '' });
    }
    setErrors({});
  }, [editando]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!formData.nome.trim()) {
      setErrors({ nome: 'Nome é obrigatório' });
      return;
    }

    setSaving(true);
    try {
      if (editando && editando.id) {
        await updateGenero({ ...editando, nome: formData.nome });
      } else {
        await createGenero({ nome: formData.nome });
      }
      setFormData({ nome: '' });
      setEditando(null);
      await loadGeneros();
    } catch (error: any) {
      const msg = error?.response?.data?.message || 'Erro ao salvar gênero.';
      alert(typeof msg === 'string' ? msg : JSON.stringify(msg));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir este gênero?')) return;
    try {
      await deleteGenero(id);
      await loadGeneros();
    } catch (error: any) {
      const msg = error?.response?.data?.message || 'Erro ao deletar gênero.';
      alert(typeof msg === 'string' ? msg : JSON.stringify(msg));
    }
  };

  return (
    <>
      <Navbar />
      <div className="cine-main-content fade-in">
        <div className="container py-4">
        <div className="card border-0 shadow-sm mb-4 cine-card">
          <div className="card-body d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <i className="bi bi-tags-fill text-danger fs-2 me-3"></i>
              <div>
                <h1 className="mb-0 fw-bold text-danger">Gêneros</h1>
                <p className="text-muted mb-0">Gerencie os gêneros dos filmes</p>
              </div>
            </div>
            <span className="badge bg-danger fs-6">{generos.length} gênero(s)</span>
          </div>
        </div>

        {/* Formulário */}
        <div className="card border-0 shadow-sm bg-light mb-4 cine-card">
          <div className="card-header cine-card-header bg-white d-flex justify-content-between align-items-center">
            <h5 className="mb-0 text-danger">
              <i className={`bi ${editando ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
              {editando ? 'Editar Gênero' : 'Cadastrar Gênero'}
            </h5>
            {editando && (
              <button className="btn btn-sm btn-outline-danger" onClick={() => setEditando(null)}>
                Cancelar
              </button>
            )}
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row align-items-end">
                <div className="col-md-8 mb-3">
                  <label className="form-label text-secondary fw-bold small">Nome do Gênero *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.nome ? 'is-invalid' : ''}`}
                    value={formData.nome}
                    onChange={(e) => {
                      setFormData({ nome: e.target.value });
                      setErrors({});
                    }}
                    placeholder="Ex: Ação, Comédia, Terror..."
                  />
                  {errors.nome && <div className="invalid-feedback">{errors.nome}</div>}
                </div>
                <div className="col-md-4 mb-3">
                  <button type="submit" className="btn btn-danger w-100" disabled={saving}>
                    {saving ? (
                      <><span className="spinner-border spinner-border-sm me-2"></span>Salvando...</>
                    ) : (
                      <><i className="bi bi-check-lg me-2"></i>{editando ? 'Salvar Alterações' : 'Cadastrar'}</>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Lista */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-danger" role="status"></div>
            <p className="mt-2 text-muted">Carregando gêneros...</p>
          </div>
        ) : generos.length === 0 ? (
          <div className="alert alert-light text-center border shadow-sm">
            <i className="bi bi-tags me-2"></i>
            Nenhum gênero cadastrado. Adicione um gênero usando o formulário acima.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle shadow-sm cine-table">
              <thead className="bg-danger text-white">
                <tr>
                  <th><i className="bi bi-tag me-1"></i>Nome</th>
                  <th className="text-end">Ações</th>
                </tr>
              </thead>
              <tbody>
                {generos.map((genero) => (
                  <tr key={genero.id}>
                    <td className="fw-bold">{genero.nome}</td>
                    <td className="text-end">
                      <div className="btn-group">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => setEditando(genero)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => genero.id && handleDelete(genero.id)}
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
        )}
      </div>
      </div>
    </>
  );
};

export default Generos;
