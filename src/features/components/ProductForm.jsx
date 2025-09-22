import React, { useState, useEffect } from 'react';
import productService from '../services/productService';
import '../../styles/form.css';

const ProductDashboard = () => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    type: '',
    warrantyPeriod: '',
    purchaseDate: '',
  });

  const [products, setProducts] = useState([]);
  const userId = 1;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const fetchProducts = async () => {
    try {
      const res = await productService.getProducts(userId);
      // console.log('Backend response', res);
      setProducts(res);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await productService.createProduct(formData, userId);
      alert('Product created successfully');
      setFormData({
        name: '',
        brand: '',
        type: '',
        warrantyPeriod: '',
        purchaseDate: '',
      });
      await fetchProducts();
    } catch (error) {
      console.error(error);
      alert('Error saving the product');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>ProductHub</h2>
        <ul>
          <li>Dashboard</li>
          <li>My Products</li>
          <li>Settings</li>
        </ul>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
          <h1>Product Management</h1>
        </header>

        <section className="form-card">
          <h2>Add Product</h2>
          <form onSubmit={handleSubmit} className="product-form">
            <input
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              name="brand"
              placeholder="Brand"
              value={formData.brand}
              onChange={handleChange}
              required
            />
            <input
              name="type"
              placeholder="Type"
              value={formData.type}
              onChange={handleChange}
              required
            />
            <input
              name="warrantyPeriod"
              type="number"
              placeholder="Warranty Period (months)"
              value={formData.warrantyPeriod}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  warrantyPeriod: e.target.value,
                }))
              }
              required
            />
            <input
              name="purchaseDate"
              type="date"
              value={formData.purchaseDate}
              onChange={handleChange}
              required
            />
            <button type="submit">Add Product</button>
          </form>
        </section>

        <section className="product-list">
          <h2>My Products</h2>
          {products.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Brand</th>
                  <th>Type</th>
                  <th>Warranty</th>
                  <th>Purchase Date</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.brand}</td>
                    <td>{product.type}</td>
                    <td>{product.warrantyPeriod} months</td>
                    <td>{product.purchaseDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
};

export default ProductDashboard;
