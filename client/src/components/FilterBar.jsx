import React from 'react';

const STATUS_OPTIONS = ['', 'Active', 'Booked', 'Expired'];

function FilterBar({ filters, onChange, disabled }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="card filter-bar">
      <div className="filter-grid">
        <div className="form-field">
          <label htmlFor="filter-country">Filter by country</label>
          <input
            id="filter-country"
            name="country"
            type="text"
            placeholder="Any country"
            value={filters.country}
            onChange={handleChange}
            disabled={disabled}
          />
        </div>

        <div className="form-field">
          <label htmlFor="filter-status">Filter by status</label>
          <select
            id="filter-status"
            name="status"
            value={filters.status}
            onChange={handleChange}
            disabled={disabled}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status || 'any'} value={status}>
                {status || 'Any status'}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;

