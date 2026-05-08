import React, { useState, useEffect } from 'react';
import { ProductService, ContractService } from '../services/api';
import ProductList from './ProductList';
import ProductForm from './ProductForm';
import ContractsList from './ContractsList';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [activeTab, setActiveTab] = useState('products');

  const loadData = async () => {
    try {
      const [prodRes, conRes] = await Promise.all([
        ProductService.getAll(),
        ContractService.getUserContracts()
      ]);
      setProducts(prodRes.data);
      setContracts(conRes.data);
    } catch (err) {
      console.error('Load data error', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const isFarmer = user.role === 'farmer';

  return (
    <div>
      <h1>{isFarmer ? 'Farmer Dashboard' : 'Buyer Dashboard'}</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button className="btn" onClick={() => setActiveTab('products')}>Products</button>
        <button className="btn" onClick={() => setActiveTab('contracts')}>Contracts</button>
      </div>

      {activeTab === 'products' && (
        <div>
          {isFarmer ? (
            <ProductForm onSuccess={loadData} />
          ) : (
            <ProductList products={products} onAccept={loadData} />
          )}
        </div>
      )}

      {activeTab === 'contracts' && (
        <ContractsList contracts={contracts} />
      )}
    </div>
  );
};

export default Dashboard;

