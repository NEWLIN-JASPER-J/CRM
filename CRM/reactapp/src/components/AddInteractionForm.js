import React, { useState } from 'react';
import { apiPost } from '../utils/api';
import './AddInteractionForm.css';

const AddInteractionForm = ({ customerId, onSuccess }) => {
  const [interactionType, setInteractionType] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!interactionType) newErrors.interactionType = 'Interaction type is required';
    if (!description) newErrors.description = 'Description is required';
    if (!status) newErrors.status = 'Status is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
    setErrorMsg('');
    if (!validate()) return;

    try {
      await apiPost(`/api/interactions`, {
        customerId,
        interactionType,
        description,
        status
      });
      setInteractionType('');
      setDescription('');
      setStatus('');
      setErrors({});
      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to add interaction. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Interaction</h3>

      <label>Interaction Type</label>
      <select
        data-testid="interactionType-select"
        value={interactionType}
        onChange={(e) => setInteractionType(e.target.value)}
      >
        <option value="">Select</option>
        <option value="PURCHASE">PURCHASE</option>
        <option value="INQUIRY">INQUIRY</option>
      </select>
      {errors.interactionType && (
        <div data-testid="interactionType-error">{errors.interactionType}</div>
      )}

      <label>Description</label>
      <input
        type="text"
        data-testid="description-input"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      {errors.description && (
        <div data-testid="description-error">{errors.description}</div>
      )}

      <label>Status</label>
      <select
        data-testid="status-select"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">Select</option>
        <option value="OPEN">OPEN</option>
        <option value="CLOSED">CLOSED</option>
      </select>
      {errors.status && (
        <div data-testid="status-error">{errors.status}</div>
      )}

      <button type="submit" data-testid="add-btn">
        Add
      </button>

      {success && (
        <div data-testid="success-msg" style={{ color: 'green', marginTop: '8px' }}>
          Interaction added successfully
        </div>
      )}

      {errorMsg && (
        <div data-testid="error-msg" style={{ color: 'red', marginTop: '8px' }}>
          {errorMsg}
        </div>
      )}
    </form>
  );
};

export default AddInteractionForm;
