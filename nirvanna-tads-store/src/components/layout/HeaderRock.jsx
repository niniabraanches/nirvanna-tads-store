import { Link } from "react-router-dom";

import {
  useAuth,
} from "../../contexts/AuthContext";

export default function HeaderRock() {
  const {
    usuario,
    logout,
  } = useAuth();

  return (
    <header className="header">
      <div className="logo">
        🎸 Nirvanna Store
      </div>

      <nav className="menu">
        <Link to="/">
          Home
        </Link>

        {!usuario && (
          <Link to="/login">
            Login
          </Link>
        )}

        {usuario && (
          <>
            <Link to="/area-vip">
              Área VIP
            </Link>

            <button
              className="btn-logout"
              onClick={logout}
            >
              Sair
            </button>
          </>
        )}
      </nav>
    </header>
  );
}