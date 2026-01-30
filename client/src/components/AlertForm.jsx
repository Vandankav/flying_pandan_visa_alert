import React, { useState } from 'react';
import ErrorMessage from './ErrorMessage';

const VISA_TYPES = ['Tourist', 'Business', 'Student'];
const STATUS_OPTIONS = ['Active', 'Booked', 'Expired'];

const initialForm = {
  country: '',
  city: '',
  visaType: 'Tourist',
  status: 'Active'
};

function AlertForm({ onCreate, loading }) {
  const [form, setForm] = useState(initialForm);
  const [validationError, setValidationError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    if (!form.country.trim()) {
      return 'Country is required.';
    }
    if (!form.city.trim()) {
      return 'City is required.';
    }
    if (!VISA_TYPES.includes(form.visaType)) {
      return 'Visa type is invalid.';
    }
    if (!STATUS_OPTIONS.includes(form.status)) {
      return 'Status is invalid.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    const error = validate();
    if (error) {
      setValidationError(error);
      return;
    }

    try {
      await onCreate({
        country: form.country.trim(),
        city: form.city.trim(),
        visaType: form.visaType,
        status: form.status
      });
      setForm(initialForm);
    } catch (err) {
      // error is handled in parent hook, but we avoid swallowing here
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="country">Country</label>
          <input
            id="country"
            name="country"
            type="text"
            placeholder="e.g., USA"
            value={form.country}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            type="text"
            placeholder="e.g., New York"
            value={form.city}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="visaType">Visa Type</label>
          <select id="visaType" name="visaType" value={form.visaType} onChange={handleChange}>
            {VISA_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {validationError && <ErrorMessage message={validationError} />}

      <div className="form-actions">
        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? 'Saving...' : 'Create Alert'}
        </button>
      </div>
    </form>
  );
}

export default AlertForm;

