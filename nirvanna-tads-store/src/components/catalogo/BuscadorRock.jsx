export default function BuscadorRock({
  busca,
  setBusca,
}) {
  return (
    <div className="busca-container">
      <input
        type="text"
        placeholder="🔎 Buscar produto..."
        value={busca}
        onChange={(e) =>
          setBusca(e.target.value)
        }
      />
    </div>
  );
}