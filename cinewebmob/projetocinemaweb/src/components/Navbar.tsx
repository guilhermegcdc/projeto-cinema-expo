import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger mb-4 shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <i className="bi bi-film"></i> CINEWEB
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold mx-2" to="/generos">GÊNEROS</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold mx-2" to="/filmes">FILMES</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold mx-2" to="/salas">SALAS</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold mx-2" to="/sessoes">SESSÕES</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold mx-2" to="/lanches">LANCHES</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}