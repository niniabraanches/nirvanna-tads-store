import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Layout from "../components/layout/Layout";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [senha, setSenha] =
    useState("");

  const [erro, setErro] =
    useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const sucesso =
      login(email, senha);

    if (sucesso) {
      navigate("/area-vip");
    } else {
      setErro(
        "Usuário ou senha inválidos"
      );
    }
  }

  return (
    <Layout>
      <div className="login-container">
        <h1>🔐 Login</h1>

        <form
          onSubmit={handleSubmit}
          className="login-form"
        >
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) =>
              setSenha(e.target.value)
            }
          />

          <button type="submit">
            Entrar
          </button>

          {erro && (
            <p className="erro-login">
              {erro}
            </p>
          )}
        </form>
      </div>
    </Layout>
  );
}