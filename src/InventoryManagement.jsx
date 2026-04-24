import React, { useState, useEffect } from 'react';
import axios from 'axios';

const InventoryManagement = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  // This fires the second the component loads, fetching live data from your Node server
  useEffect(() => {
    // The dashboard now queries the global Render server
    axios.get('https://pepper-operations-api.onrender.com/api/inventory')
      .then(response => {
        setInventory(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Network Error:", error);
        setLoading(false);
      });
  }, []);
  return (
    <div style={{ padding: '20px', border: '1px solid #e5e7eb', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <h2 style={{ color: '#111827', borderBottom: '2px solid #f3f4f6', paddingBottom: '10px' }}>
        Live Logistics & Inventory Module (Connected)
      </h2>
      
      {loading ? (
        <p style={{ marginTop: '15px', color: '#6b7280' }}>Establishing secure connection to MongoDB...</p>
      ) : (
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '15px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb', color: '#4b5563' }}>
              <th style={{ padding: '10px' }}>Batch Origin</th>
              <th style={{ padding: '10px' }}>Volume</th>
              <th style={{ padding: '10px' }}>Commodity Rate</th>
              <th style={{ padding: '10px' }}>Logistics Status</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => (
              <tr key={item._id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '10px', fontWeight: '500' }}>{item.batch}</td>
                <td style={{ padding: '10px' }}>{item.quantity}</td>
                <td style={{ padding: '10px', color: '#059669' }}>{item.rate}</td>
                <td style={{ padding: '10px' }}>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default InventoryManagement;