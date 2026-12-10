import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiGet } from '../utils/api';
import './CustomerList.css';

const CustomerList = () => {
  const [customers, setCustomers] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    apiGet('/api/customers')
      .then((data) => {
        if (mounted) setCustomers(data || []);
      })
      .catch(() => {
        if (mounted) setCustomers([]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (customers === null) {
    return <div data-testid="loading">Loading...</div>;
  }

  if (customers.length === 0) {
    return <div data-testid="empty-msg">No customers found</div>;
  }

  const filteredCustomers = customers.filter((c) => {
    const fullName =
      `${c.firstName ? `${c.firstName} ` : ''}${c.lastName ? c.lastName : ''}`.trim() ||
      `${c.name || ''}`;
    return (
      fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.customerType || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="customer-list-container">
      <h2>Customer List</h2>

      <input
        type="text"
        placeholder="Search customers..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        data-testid="search-input"
        className="search-input"
      />

      <table data-testid="customer-table" className="customer-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCustomers.map((c) => (
            <tr key={c.id}>
              <td>
                {`${c.firstName ? `${c.firstName} ` : ''}${c.lastName ? c.lastName : ''}`.trim() ||
                  `${c.name || ''}`}
              </td>
              <td>{c.email}</td>
              <td>{c.customerType}</td>
              <td>
                <button
                  data-testid={`view-details-${c.id}`}
                  className="view-btn"
                  onClick={() => navigate(`/customers/${c.id}`)}
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerList;


