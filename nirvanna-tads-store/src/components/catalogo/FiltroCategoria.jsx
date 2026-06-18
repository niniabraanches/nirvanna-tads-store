export default function FiltroCategoria({
  categoria,
  setCategoria,
}) {
  return (
    <div className="filtro-container">
      <select
        value={categoria}
        onChange={(e) =>
          setCategoria(e.target.value)
        }
      >
        <option value="">
          Todas as categorias
        </option>

        <option value="beauty">
          Beauty
        </option>

        <option value="fragrances">
          Fragrances
        </option>

        <option value="furniture">
          Furniture
        </option>

        <option value="groceries">
          Groceries
        </option>
      </select>
    </div>
  );
}