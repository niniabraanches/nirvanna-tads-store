import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Layout from "../components/layout/Layout";

export default function Produto() {
  const { id } = useParams();

  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarProduto() {
      try {
        const resposta = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        const dados = await resposta.json();

        setProduto(dados);
      } catch (erro) {
        console.error(erro);
      } finally {
        setCarregando(false);
      }
    }

    carregarProduto();
  }, [id]);

  if (carregando) {
    return (
      <Layout>
        <h2>Carregando produto...</h2>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="produto-detalhe">
        <img
          src={produto.thumbnail}
          alt={produto.title}
        />

        <div className="produto-info">
          <h1>{produto.title}</h1>

          <p className="produto-categoria">
            {produto.category}
          </p>

          <p className="produto-descricao">
            {produto.description}
          </p>

          <p className="produto-preco">
            {new Intl.NumberFormat(
              "pt-BR",
              {
                style: "currency",
                currency: "BRL",
              }
            ).format(produto.price * 5.5)}
          </p>

          <p>
            ⭐ Avaliação: {produto.rating}
          </p>

          <p>
            📦 Estoque: {produto.stock}
          </p>
        </div>
      </div>
    </Layout>
  );
}