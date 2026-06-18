import CardProduto from "./CardProduto";

export default function CatalogoRock({ produtos }) {
  return (
    <div className="grid-produtos">
      {produtos.map((produto) => (
        <CardProduto
          key={produto.id}
          produto={produto}
        />
      ))}
    </div>
  );
}