import { useSearchParams } from 'react-router-dom'

function CategoryFilter({ categories }) {
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedCategory = searchParams.get('category') || ''

  function handleCategoryChange(event) {
    const value = event.target.value
    const newParams = new URLSearchParams(searchParams)

    if (value) {
      newParams.set('category', value)
    } else {
      newParams.delete('category')
    }

    newParams.delete('page')
    setSearchParams(newParams)
  }

  return (
    <div className="category-filter">
      <label htmlFor="category">Kategori:</label>

      <select
        id="category"
        value={selectedCategory}
        onChange={handleCategoryChange}
      >
        <option value="">Semua Kategori</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  )
}

export default CategoryFilter
