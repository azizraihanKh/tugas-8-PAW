import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { useSearchParams } from "react-router-dom";
import { getCategories } from "../services/productService";
import CategoryFilter from "../components/CategoryFilter";
import { useEffect, useState } from "react";
import SortSelect from "../components/SortSelect";
import Pagination from "../components/Pagination";

function Products() {
  const { products, loading, error } = useProducts();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search")?.toLowerCase() || "";

  const category = searchParams.get("category") || "";

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search);
    const matchesCategory = category === "" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const sort = searchParams.get("sort") || "";

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.price - b.price;

      case "price-desc":
        return b.price - a.price;

      case "name-asc":
        return a.title.localeCompare(b.title);

      case "name-desc":
        return b.title.localeCompare(a.title);

      default:
        return 0;
    }
  });

  const itemsPerPage = 8;
  const currentPage = Number(searchParams.get("page")) || 1;

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);

  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => console.error(err));
  }, []);

  if (loading) {
    return <p>Memuat produk...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (products.length === 0) {
    return <p>Belum ada produk yang tersedia.</p>;
  }

  return (
    <section>
      <h1>Semua Produk</h1>

      <SearchBar />
      <CategoryFilter categories={categories} />
      <SortSelect />

      {filteredProducts.length === 0 ? (
        <p>Produk tidak ditemukan.</p>
      ) : (
        <>
          <div className="product-list">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination totalPages={totalPages} />
        </>
      )}
    </section>
  );
}

export default Products;
