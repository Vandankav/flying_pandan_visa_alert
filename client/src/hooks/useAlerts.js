import { useCallback, useEffect, useState } from 'react';
import { fetchAlerts, createAlertApi, updateAlertApi, deleteAlertApi } from '../api/alertsApi';

const initialFilters = {
  country: '',
  status: ''
};

function useAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadAlerts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAlerts(filters);
      setAlerts(data);
    } catch (err) {
      setError(err.message || 'Failed to load alerts.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadAlerts();
  }, [loadAlerts]);

  const refresh = () => {
    loadAlerts();
  };

  const createAlert = async (payload) => {
    setLoading(true);
    setError('');
    try {
      await createAlertApi(payload);
      await loadAlerts();
    } catch (err) {
      setError(err.message || 'Failed to create alert.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateAlertStatus = async (id, status) => {
    setLoading(true);
    setError('');
    try {
      await updateAlertApi(id, { status });
      await loadAlerts();
    } catch (err) {
      setError(err.message || 'Failed to update alert.');
    } finally {
      setLoading(false);
    }
  };

  const deleteAlert = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this alert?');
    if (!confirmDelete) return;

    setLoading(true);
    setError('');
    try {
      await deleteAlertApi(id);
      await loadAlerts();
    } catch (err) {
      setError(err.message || 'Failed to delete alert.');
    } finally {
      setLoading(false);
    }
  };

  return {
    alerts,
    loading,
    error,
    filters,
    setFilters,
    createAlert,
    updateAlertStatus,
    deleteAlert,
    refresh
  };
}

export default useAlerts;

