const API_URL = 'https://fakestoreapi.com'

export async function getProducts() {
  const response = await fetch(`${API_URL}/products`)

  if (!response.ok) {
    throw new Error('Gagal mengambil data produk')
  }

  return response.json()
}

export async function getProductById(id) {
  const response = await fetch(`${API_URL}/products/${id}`)

  if (!response.ok) {
    throw new Error('Gagal mengambil detail produk')
  }

  return response.json()
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/products/categories`)

  if (!response.ok) {
    throw new Error('Gagal mengambil kategori produk')
  }

  return response.json()
}