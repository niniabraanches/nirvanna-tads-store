import Layout from "../components/layout/Layout";

import {
  useAuth,
} from "../contexts/AuthContext";

export default function AreaVIP() {
  const { usuario } =
    useAuth();

  return (
    <Layout>
      <h1>🤘 Área VIP</h1>

      <p>
        Bem-vindo,
        {" "}
        {usuario}
      </p>

      <p>
        Você está em uma área
        protegida da Nirvanna
        TADS Store.
      </p>
    </Layout>
  );
}