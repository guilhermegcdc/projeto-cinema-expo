import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';

const NotFound = () => {
  return (
    <>
      <Navbar />
      <div className="cine-main-content">
        <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
          <div className="container" style={{ maxWidth: '560px' }}>
            <div className="card cine-card border-0 shadow text-center p-5">
              <div className="card-body">
                {/* Decorative film strip icons */}
                <div className="mb-3 d-flex justify-content-center gap-3 opacity-25">
                  <i className="bi bi-film text-danger fs-2"></i>
                  <i className="bi bi-camera-reels text-danger fs-2"></i>
                  <i className="bi bi-ticket-perforated text-danger fs-2"></i>
                </div>

                <i className="bi bi-exclamation-triangle text-danger display-1 mb-4 d-block"></i>

                <h1 className="display-1 text-dark fw-bold">404</h1>

                <p className="lead text-secondary mb-4">
                  Oops! A página que você está procurando não foi encontrada.
                </p>

                <Link to="/" className="btn btn-danger btn-lg">
                  <i className="bi bi-house me-2"></i>
                  Voltar para o Início
                </Link>

                {/* Decorative bottom film strip */}
                <div className="mt-4 d-flex justify-content-center gap-3 opacity-25">
                  <i className="bi bi-ticket-perforated text-danger fs-2"></i>
                  <i className="bi bi-camera-reels text-danger fs-2"></i>
                  <i className="bi bi-film text-danger fs-2"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;