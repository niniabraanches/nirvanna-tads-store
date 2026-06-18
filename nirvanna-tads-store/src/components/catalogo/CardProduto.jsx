import { Link } from "react-router-dom";

export default function CardProduto({ produto }) {
  return (
    <Link
      to={`/produto/${produto.id}`}
      className="card-produto"
    >
      <img
        src={produto.thumbnail}
        alt={produto.title}
      />

      <h3>{produto.title}</h3>

      <p className="categoria">
        {produto.category}
      </p>

      <p className="preco">
        {new Intl.NumberFormat(
          "pt-BR",
          {
            style: "currency",
            currency: "BRL",
          }
        ).format(produto.price * 5.5)}
      </p>
    </Link>
  );
}