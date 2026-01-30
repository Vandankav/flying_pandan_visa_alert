import React from "react";
import StatusBadge from "./StatusBadge";

const STATUS_OPTIONS = ["Active", "Booked", "Expired"];

function AlertsTable({ alerts, onUpdateStatus, onDelete }) {
  if (!alerts || alerts.length === 0) {
    return (
      <div className="card empty-state">
        No alerts found. Try creating one above.
      </div>
    );
  }

  const handleStatusChange = (id, e) => {
    const value = e.target.value;
    if (!value) return;
    onUpdateStatus(id, value);
  };

  return (
    <div className="card table-card">
      <div className="table-wrapper">
        <table className="alerts-table">
          <thead>
            <tr>
              <th>Country</th>
              <th>City</th>
              <th>Visa Type</th>
              <th>Status</th>
              <th>Created At</th>
              <th style={{ minWidth: "180px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id}>
                <td>{alert.country}</td>
                <td>{alert.city}</td>
                <td>{alert.visaType}</td>
                <td>
                  <StatusBadge status={alert.status} />
                </td>
                <td>{new Date(alert.createdAt).toLocaleString()}</td>
                <td className="actions-cell">
                  <select
                    className="status-select"
                    value={alert.status}
                    onChange={(e) => handleStatusChange(alert.id, e)}
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => onDelete(alert.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AlertsTable;
