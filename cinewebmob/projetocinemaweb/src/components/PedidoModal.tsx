import { useState, useEffect } from 'react';
import { SessaoComDetalhes, LancheCombo } from '@/types';
import { createIngresso, createPedido, getLanches } from '@/services/api';

interface PedidoModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessao: SessaoComDetalhes | null;
}

const PedidoModal = ({ isOpen, onClose, sessao }: PedidoModalProps) => {
  const [qtInteira, setQtInteira] = useState(0);
  const [qtMeia, setQtMeia] = useState(0);
  const [lanchesDisponiveis, setLanchesDisponiveis] = useState<LancheCombo[]>([]);
  const [lanchesSelecionados, setLanchesSelecionados] = useState<{ lanche: LancheCombo; qtd: number }[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQtInteira(0);
      setQtMeia(0);
      setLanchesSelecionados([]);
      setSuccess(false);
      loadLanches();
    }
  }, [isOpen]);

  const loadLanches = async () => {
    try {
      const res = await getLanches();
      setLanchesDisponiveis(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddLanche = (lanche: LancheCombo) => {
    setLanchesSelecionados((prev) => {
      const existing = prev.find((item) => item.lanche.id === lanche.id);
      if (existing) {
        return prev.map((item) =>
          item.lanche.id === lanche.id ? { ...item, qtd: item.qtd + 1 } : item
        );
      }
      return [...prev, { lanche, qtd: 1 }];
    });
  };

  const handleRemoveLanche = (lancheId: string) => {
    setLanchesSelecionados((prev) => prev.filter((item) => item.lanche.id !== lancheId));
  };

  const getQtdSelecionada = (lancheId: string) => {
    const item = lanchesSelecionados.find((i) => i.lanche.id === lancheId);
    return item ? item.qtd : 0;
  };

  // Preço vem da sessão (valorIngresso). Meia = metade do preço.
  const precoInteira = sessao?.valorIngresso ?? 0;
  const precoMeia = precoInteira / 2;

  const totalIngressos = qtInteira * precoInteira + qtMeia * precoMeia;
  const totalLanches = lanchesSelecionados.reduce((acc, item) => acc + (item.lanche.preco * item.qtd), 0);
  const valorTotal = totalIngressos + totalLanches;

  const handleSubmit = async () => {
    if (!sessao?.id) return;
    if (qtInteira === 0 && qtMeia === 0 && lanchesSelecionados.length === 0) {
      alert('Selecione pelo menos um ingresso ou lanche.');
      return;
    }

    setLoading(true);
    try {
      const ingressoIds: string[] = [];

      // 1. Criar ingressos inteiros no backend
      for (let i = 0; i < qtInteira; i++) {
        const res = await createIngresso({
          sessaoId: sessao.id!,
          tipo: 'inteira',
          valorPago: precoInteira,
        });
        ingressoIds.push(res.data.id!);
      }

      // 2. Criar ingressos meia no backend
      for (let i = 0; i < qtMeia; i++) {
        const res = await createIngresso({
          sessaoId: sessao.id!,
          tipo: 'meia',
          valorPago: precoMeia,
        });
        ingressoIds.push(res.data.id!);
      }

      // 3. Montar lista de lancheIds (repetidos se qtd > 1)
      const lancheIds: string[] = [];
      for (const item of lanchesSelecionados) {
        for (let i = 0; i < item.qtd; i++) {
          lancheIds.push(item.lanche.id!);
        }
      }

      // 4. Criar pedido com IDs — backend calcula valorTotal automaticamente
      await createPedido({ ingressoIds, lancheIds });

      setSuccess(true);
      setTimeout(() => onClose(), 2000);
    } catch (error: any) {
      console.error('Erro ao processar venda:', error);
      const msg = error?.response?.data?.message || 'Erro ao processar pedido.';
      alert(typeof msg === 'string' ? msg : JSON.stringify(msg));
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content bg-white border-0 shadow" style={{ borderRadius: '12px', overflow: 'hidden' }}>

          <div className="modal-header bg-danger text-white border-0 cine-gradient-header">
            <h5 className="modal-title"><i className="bi bi-cart me-2"></i>Novo Pedido</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose} disabled={loading}></button>
          </div>

          <div className="modal-body">
            {success ? (
              <div className="text-center py-5">
                <i className="bi bi-check-circle-fill text-success display-1"></i>
                <h4 className="mt-3 text-success">Pedido Realizado com Sucesso!</h4>
                <p className="text-muted">Ingressos criados e pedido registrado no sistema.</p>
              </div>
            ) : (
              <div className="row">
                <div className="col-md-7 border-end">
                  <h6 className="text-danger fw-bold mb-3 border-bottom pb-2">1. Selecione os Ingressos</h6>

                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <div>
                      <span className="fw-semibold">Inteira</span>
                      <small className="d-block text-success fw-bold">R$ {precoInteira.toFixed(2)}</small>
                    </div>
                    <input
                      type="number"
                      min="0"
                      className="form-control w-25"
                      value={qtInteira}
                      onChange={(e) => setQtInteira(Math.max(0, Number(e.target.value)))}
                    />
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <span className="fw-semibold">Meia-entrada</span>
                      <small className="d-block text-success fw-bold">R$ {precoMeia.toFixed(2)}</small>
                    </div>
                    <input
                      type="number"
                      min="0"
                      className="form-control w-25"
                      value={qtMeia}
                      onChange={(e) => setQtMeia(Math.max(0, Number(e.target.value)))}
                    />
                  </div>

                  <h6 className="text-danger fw-bold mb-3 border-bottom pb-2">2. Adicionar Lanches</h6>
                  <div className="list-group mb-3" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                    {lanchesDisponiveis.length === 0 && (
                      <p className="text-muted text-center small">Nenhum lanche disponível.</p>
                    )}
                    {lanchesDisponiveis.map(lanche => {
                      const qtdNoCarrinho = getQtdSelecionada(lanche.id!);
                      return (
                        <button
                          key={lanche.id}
                          type="button"
                          className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                          onClick={() => handleAddLanche(lanche)}
                        >
                          <div>
                            <strong>{lanche.nome}</strong>
                            <small className="d-block text-muted">{lanche.descricao}</small>
                            {qtdNoCarrinho > 0 && (
                              <small className="text-danger d-block mt-1">No carrinho: {qtdNoCarrinho}</small>
                            )}
                          </div>
                          <span className="badge rounded-pill bg-danger">
                            R$ {lanche.preco.toFixed(2)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="col-md-5">
                  <h6 className="text-danger fw-bold mb-3 border-bottom pb-2">Resumo do Pedido</h6>

                  <div className="card bg-light border-0 mb-3">
                    <div className="card-body p-3">
                      <small className="d-block text-dark"><strong>Filme:</strong> {sessao?.filme?.titulo}</small>
                      <small className="d-block text-dark"><strong>Sala:</strong> {sessao?.sala?.numero}</small>
                      <small className="d-block text-dark">
                        <strong>Data:</strong> {sessao?.data && new Date(sessao.data).toLocaleString('pt-BR')}
                      </small>
                    </div>
                  </div>

                  <ul className="list-group list-group-flush small mb-3">
                    {qtInteira > 0 && (
                      <li className="list-group-item d-flex justify-content-between">
                        <span>{qtInteira}x Inteira</span>
                        <span>R$ {(qtInteira * precoInteira).toFixed(2)}</span>
                      </li>
                    )}
                    {qtMeia > 0 && (
                      <li className="list-group-item d-flex justify-content-between">
                        <span>{qtMeia}x Meia-entrada</span>
                        <span>R$ {(qtMeia * precoMeia).toFixed(2)}</span>
                      </li>
                    )}
                    {lanchesSelecionados.map((item, idx) => (
                      <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                        <span>{item.qtd}x {item.lanche.nome}</span>
                        <div>
                          <span className="me-2 fw-bold">R$ {(item.qtd * item.lanche.preco).toFixed(2)}</span>
                          <i
                            className="bi bi-x-circle text-danger"
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleRemoveLanche(item.lanche.id!)}
                          ></i>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="alert alert-secondary border-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-bold text-dark">Total:</span>
                      <span className="fs-4 fw-bold text-danger">R$ {valorTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    className="btn btn-success w-100 py-2 fw-bold shadow-sm"
                    onClick={handleSubmit}
                    disabled={loading || valorTotal === 0}
                  >
                    {loading
                      ? <><span className="spinner-border spinner-border-sm me-2"></span>Processando...</>
                      : <><i className="bi bi-check-circle me-2"></i>Finalizar Pedido</>
                    }
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PedidoModal;