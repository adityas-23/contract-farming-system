import React from 'react';
import { ContractService } from '../services/api';

const ProductList = ({ products, onAccept }) => {
  const handleAccept = async (productId) => {
    if (window.confirm('Accept this contract?')) {
      try {
        await ContractService.accept(productId);
        onAccept();
        alert('Contract created - check Contracts tab for chat!');
      } catch (err) {
        alert('Error accepting contract');
      }
    }
  };

  return (
    <div className="card">
      <h3>Available Products</h3>
      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {products.map(product => (
            <div key={product._id} className="card">
              <h4>{product.name}</h4>
              <p>{product.description}</p>
              <p><strong>Price:</strong> ${product.price}</p>
              <p><strong>Qty:</strong> {product.quantity}</p>
              <p><strong>Duration:</strong> {product.contractDuration}</p>
              <p><em>By farmer: {product.farmer?.name}</em></p>
              <button className="btn" onClick={() => handleAccept(product._id)}>
                Accept Contract
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;

