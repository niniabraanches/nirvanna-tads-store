import { useEffect, useState } from "react";

export default function useCatalogo() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarProdutos() {
      try {
        setCarregando(true);

        const resposta = await fetch(
          "https://dummyjson.com/products"
        );

        const dados = await resposta.json();

        setProdutos(dados.products);
      } catch (error) {
        setErro("Erro ao carregar produtos");
      } finally {
        setCarregando(false);
      }
    }

    carregarProdutos();
  }, []);

  return {
    produtos,
    carregando,
    erro,
  };
}