import { ProductApi } from './api/productApi';

const ProductService = {
  createProduct: async (formData, userId) => {
    try {
      const payload = {
        ...formData,
        warrantyPeriod: Number(formData.warrantyPeriod),
        userId,
      };
      return await ProductApi.createProduct(payload);
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  getProducts: async (userId) => {
    try {
      return await ProductApi.getProducts(userId);
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },
};

export default ProductService;
