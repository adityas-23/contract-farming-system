import React from 'react';
import { Link } from 'react-router-dom';

const ContractsList = ({ contracts }) => {
  return (
    <div className="card">
      <h3>Your Contracts</h3>
      {contracts.length === 0 ? (
        <p>No contracts yet</p>
      ) : (
        contracts.map(contract => (
          <div key={contract._id} className="card" style={{ marginBottom: '10px' }}>
            <h4>Product: {contract.product?.name}</h4>
            <p>Status: <span style={{ fontWeight: 'bold', color: contract.status === 'accepted' ? 'green' : 'orange' }}>{contract.status.toUpperCase()}</span></p>
            <p>Farmer: {contract.farmer?.name}</p>
            <p>Buyer: {contract.buyer?.name}</p>
            <p>Created: {new Date(contract.createdAt).toLocaleDateString()}</p>
            {/* Chat button to be added later */}
            <Link to={`/chat/${contract._id}`} className="btn">Open Chat</Link>

          </div>
        ))
      )}
    </div>
  );
};

export default ContractsList;

