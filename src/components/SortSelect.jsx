import { useSearchParams } from "react-router-dom";

function SortSelect() {
  const [searchParams, setSearchParams] = useSearchParams();

  const sort = searchParams.get("sort") || "";

  function handleSortChange(event) {
    const value = event.target.value;
    const newParams = new URLSearchParams(searchParams);

    if (value) {
      newParams.set("sort", value);
    } else {
      newParams.delete("sort");
    }

    newParams.delete("page");
    setSearchParams(newParams);
  }

  return (
    <div className="sort-select">
      <label htmlFor="sort">Urutkan:</label>

      <select id="sort" value={sort} onChange={handleSortChange}>
        <option value="">Default</option>
        <option value="price-asc">Harga Terendah</option>
        <option value="price-desc">Harga Tertinggi</option>
        <option value="name-asc">Nama A-Z</option>
        <option value="name-desc">Nama Z-A</option>
      </select>
    </div>
  );
}

export default SortSelect;
