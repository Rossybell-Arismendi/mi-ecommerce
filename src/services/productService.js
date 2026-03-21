const BASE_URL = 'https://69ae1d25c8b37f49983487b8.mockapi.io/products'


export const getProducts = async () => {
  const response = await fetch(BASE_URL)
  return response.json()
}


export const getProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`)
  return response.json()
}


export const createProduct = async (product) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  })
  return response.json()
}

export const updateProduct = async (id, product) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  })
  return response.json()
}

export const deleteProduct = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE'
  })
  return response.json()
}