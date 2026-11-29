
import { useSearchParams } from 'react-router-dom'

function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams()

  const search = searchParams.get('search') || ''

  function handleSearch(event) {
    const value = event.target.value
    const newParams = new URLSearchParams(searchParams)

    if (value) {
      newParams.set('search', value)
    } else {
      newParams.delete('search')
    }

    newParams.delete('page')
    setSearchParams(newParams)
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Cari produk..."
        value={search}
        onChange={handleSearch}
      />
    </div>
  )
}

export default SearchBar
