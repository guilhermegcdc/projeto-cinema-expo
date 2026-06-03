import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';

const Index = () => {
  return (
    <>
      <Navbar />
      <div className="cine-main-content">
        <div className="min-vh-100 d-flex flex-column bg-light">

          {/* Welcome Banner */}
          <section
            className="rounded-4 mx-3 mx-md-4 mt-4 p-5 text-center shadow"
            style={{
              background: 'linear-gradient(135deg, #fff5f5 0%, #ffe0e0 40%, #ffc8c8 100%)',
            }}
          >
            <span className="badge bg-danger text-white px-3 py-2 mb-3 fs-6">
              <i className="bi bi-star-fill me-1"></i>
              Sistema de Gerenciamento
            </span>
            <h1 className="display-3 fw-bold mb-3 text-dark">
              <span className="text-danger">Cine</span>Web
            </h1>
            <p className="lead text-secondary mb-4 mx-auto" style={{ maxWidth: '600px' }}>
              Gerencie filmes, salas, sessões e vendas de ingressos de forma simples e eficiente.
              Sistema completo para administração de cinemas.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center">
              <Link to="/filmes" className="btn btn-danger btn-lg px-4 shadow-sm">
                <i className="bi bi-camera-reels me-2"></i>
                Gerenciar Filmes
              </Link>
              <Link to="/sessoes" className="btn btn-outline-danger btn-lg px-4">
                <i className="bi bi-calendar-event me-2"></i>
                Ver Sessões
              </Link>
            </div>
          </section>

          {/* Quick Access Cards Row */}
          <section className="flex-grow-1 py-5">
            <div className="container-fluid px-4">
              <h4 className="fw-bold text-dark mb-4">
                <i className="bi bi-grid-3x3-gap text-danger me-2"></i>
                Acesso Rápido
              </h4>
              <div className="row g-4">

                {/* CARD 1: FILMES */}
                <div className="col-12 col-sm-6 col-lg">
                  <Link to="/filmes" className="text-decoration-none">
                    <div className="card cine-card bg-white border-0 shadow-sm h-100">
                      <div className="card-body text-center py-4">
                        <div className="mb-3">
                          <i className="bi bi-film text-danger display-4"></i>
                        </div>
                        <h5 className="text-dark fw-bold">Filmes</h5>
                        <p className="text-muted small mb-0">
                          Cadastre e gerencie o catálogo de filmes
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* CARD 2: SALAS */}
                <div className="col-12 col-sm-6 col-lg">
                  <Link to="/salas" className="text-decoration-none">
                    <div className="card cine-card bg-white border-0 shadow-sm h-100">
                      <div className="card-body text-center py-4">
                        <div className="mb-3">
                          <i className="bi bi-door-open text-danger display-4"></i>
                        </div>
                        <h5 className="text-dark fw-bold">Salas</h5>
                        <p className="text-muted small mb-0">
                          Configure as salas do cinema
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* CARD 3: SESSÕES */}
                <div className="col-12 col-sm-6 col-lg">
                  <Link to="/sessoes" className="text-decoration-none">
                    <div className="card cine-card bg-white border-0 shadow-sm h-100">
                      <div className="card-body text-center py-4">
                        <div className="mb-3">
                          <i className="bi bi-calendar-check text-danger display-4"></i>
                        </div>
                        <h5 className="text-dark fw-bold">Sessões</h5>
                        <p className="text-muted small mb-0">
                          Agende horários de exibição
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* CARD 4: INGRESSOS */}
                <div className="col-12 col-sm-6 col-lg">
                  <Link to="/sessoes" className="text-decoration-none">
                    <div className="card cine-card bg-white border-0 shadow-sm h-100">
                      <div className="card-body text-center py-4">
                        <div className="mb-3">
                          <i className="bi bi-ticket-perforated text-danger display-4"></i>
                        </div>
                        <h5 className="text-dark fw-bold">Ingressos</h5>
                        <p className="text-muted small mb-0">
                          Realize vendas de ingressos
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* CARD 5: GÊNEROS */}
                <div className="col-12 col-sm-6 col-lg">
                  <Link to="/generos" className="text-decoration-none">
                    <div className="card cine-card bg-white border-0 shadow-sm h-100">
                      <div className="card-body text-center py-4">
                        <div className="mb-3">
                          <i className="bi bi-tags text-danger display-4"></i>
                        </div>
                        <h5 className="text-dark fw-bold">Gêneros</h5>
                        <p className="text-muted small mb-0">
                          Gerencie os gêneros de filmes
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>

              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-white text-secondary py-3 border-top">
            <div className="container text-center">
              <small>
                <i className="bi bi-code-slash me-1 text-danger"></i>
                CineWeb © 2025 - Trabalho Acadêmico - React + TypeScript + Bootstrap
              </small>
            </div>
          </footer>

        </div>
      </div>
    </>
  );
};

export default Index;