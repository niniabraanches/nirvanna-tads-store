import { useState } from "react";

import Layout from "../components/layout/Layout";
import CatalogoRock from "../components/catalogo/CatalogoRock";
import BuscadorRock from "../components/catalogo/BuscadorRock";
import FiltroCategoria from "../components/catalogo/FiltroCategoria";
import useCatalogo from "../hooks/useCatalogo";

export default function Home() {
  const {
    produtos,
    carregando,
    erro,
  } = useCatalogo();

  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("");

  const produtosFiltrados =
    produtos.filter((produto) => {
      const correspondeBusca =
        produto.title
          .toLowerCase()
          .includes(busca.toLowerCase());

      const correspondeCategoria =
        categoria === ""
          ? true
          : produto.category === categoria;

      return (
        correspondeBusca &&
        correspondeCategoria
      );
    });

  return (
    <Layout>
      <section className="hero">
        <h1>🎸 Nirvanna TADS Store</h1>

        <p>
          O ritmo das melhores ofertas
        </p>
      </section>

      <BuscadorRock
        busca={busca}
        setBusca={setBusca}
      />

      <FiltroCategoria
        categoria={categoria}
        setCategoria={setCategoria}
      />

      {carregando && (
        <h2>Carregando produtos...</h2>
      )}

      {erro && <h2>{erro}</h2>}

      {!carregando && !erro && (
        <CatalogoRock
          produtos={produtosFiltrados}
        />
      )}
    </Layout>
  );
}