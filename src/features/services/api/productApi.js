// const BASE_URL = 'https://product-hub-backend.onrender.com/api/products';
const BASE_URL = import.meta.env.VITE_BACKEND_URL + '/api/products';

export const ProductApi = {
  createProduct: async (data) => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || 'Failed to save the product');
    }

    return res.json();
  },

  getProducts: async (userId) => {
    const res = await fetch(`${BASE_URL}/${userId}`, {
      headers: { 'Cache-Control': 'no-cache' },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || 'Failed to fetch products');
    }

    const data = await res.json();
    console.log('API raw fetch data:', data);
    return data;
  },
};
