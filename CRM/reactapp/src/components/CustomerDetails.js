import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { apiGet } from '../utils/api';
import AddInteractionForm from './AddInteractionForm';
import './CustomerDetails.css';

const CustomerDetails = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const cust = await apiGet(`/api/customers/${id}`);
      setCustomer(cust || null);

      const ints = await apiGet(`/api/customers/${id}/interactions`);
      setInteractions(Array.isArray(ints) ? ints : []);
    } catch (err) {
      setError('Customer not found');
      setCustomer(null);
      setInteractions([]);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleInteractionAdded = () => {
    fetchAll();
  };

  if (loading) {
    return (
      <div data-testid="loading">
        <span>Loading...</span>
      </div>
    );
  }

  if (error) {
    return <div data-testid="customer-detail-error">{error}</div>;
  }

  const displayName =
    [customer?.firstName, customer?.lastName].filter(Boolean).join(' ') ||
    customer?.name ||
    'Unnamed Customer';

  return (
    <div data-testid="customer-details" className="customer-details">
      <h2>Customer Details</h2>
      <h3>{displayName}</h3>
      {customer?.email && <p>{customer.email}</p>}

      <h4>Interactions</h4>
      <div>
        {interactions.length === 0 ? (
          <div data-testid="no-interactions">No interactions</div>
        ) : (
          interactions.map((it) => (
            <div key={it.id} data-testid={`interaction-row-${it.id}`} className="interaction-row">
              <div>{it.description || it.notes || 'No description'}</div>
              <div>
                {it.interactionType || 'Unknown Type'} - {it.status || 'Unknown Status'}
              </div>
            </div>
          ))
        )}
      </div>

      <AddInteractionForm customerId={customer?.id || id} onSuccess={handleInteractionAdded} />
    </div>
  );
};

export default CustomerDetails;

