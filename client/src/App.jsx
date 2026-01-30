import React from 'react';
import Layout from './components/Layout';
import AlertForm from './components/AlertForm';
import AlertsTable from './components/AlertsTable';
import FilterBar from './components/FilterBar';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import useAlerts from './hooks/useAlerts';

function App() {
  const {
    alerts,
    loading,
    error,
    filters,
    setFilters,
    createAlert,
    updateAlertStatus,
    deleteAlert,
    refresh
  } = useAlerts();

  return (
    <Layout>
      <header className="app-header">
        <div>
          <h1>Visa Slot Alert Tracker</h1>
          <p className="app-subtitle">Internal tool to track visa slot alerts across countries and cities.</p>
        </div>
        <button type="button" className="refresh-button" onClick={refresh} disabled={loading}>
          Refresh
        </button>
      </header>

      <section className="app-section">
        <h2>Create Alert</h2>
        <AlertForm onCreate={createAlert} loading={loading} />
      </section>

      <section className="app-section">
        <div className="section-header">
          <h2>Alerts</h2>
        </div>
        <FilterBar filters={filters} onChange={setFilters} disabled={loading} />
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && <AlertsTable alerts={alerts} onUpdateStatus={updateAlertStatus} onDelete={deleteAlert} />}
      </section>
    </Layout>
  );
}

export default App;

