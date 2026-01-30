const { v4: uuidv4 } = require('uuid');
const { readAlertsFromFile, writeAlertsToFile } = require('../utils/fileStorage');
const { VALID_STATUS, validateAlertPayload } = require('../models/alertModel');

async function getAllAlerts(filters = {}) {
  const alerts = await readAlertsFromFile();
  const { country, status } = filters;

  return alerts.filter((alert) => {
    let matches = true;
    if (country) {
      matches = matches && alert.country.toLowerCase().includes(country.toLowerCase());
    }
    if (status && VALID_STATUS.includes(status)) {
      matches = matches && alert.status === status;
    }
    return matches;
  });
}

async function createAlert(payload) {
  const errors = validateAlertPayload(payload, false);
  if (errors.length > 0) {
    const error = new Error(errors.join(', '));
    error.status = 400;
    throw error;
  }

  const alerts = await readAlertsFromFile();
  const now = new Date().toISOString();

  const newAlert = {
    id: uuidv4(),
    country: payload.country.trim(),
    city: payload.city.trim(),
    visaType: payload.visaType,
    status: payload.status || 'Active',
    createdAt: now
  };

  alerts.push(newAlert);
  await writeAlertsToFile(alerts);
  return newAlert;
}

async function updateAlert(id, payload) {
  const alerts = await readAlertsFromFile();
  const index = alerts.findIndex((a) => a.id === id);

  if (index === -1) {
    const error = new Error('Alert not found');
    error.status = 404;
    throw error;
  }

  const errors = validateAlertPayload(payload, true);
  if (errors.length > 0) {
    const error = new Error(errors.join(', '));
    error.status = 400;
    throw error;
  }

  const existing = alerts[index];

  const updated = {
    ...existing,
    ...(payload.country !== undefined ? { country: payload.country.trim() } : {}),
    ...(payload.city !== undefined ? { city: payload.city.trim() } : {}),
    ...(payload.visaType !== undefined ? { visaType: payload.visaType } : {}),
    ...(payload.status !== undefined ? { status: payload.status } : {})
  };

  alerts[index] = updated;
  await writeAlertsToFile(alerts);
  return updated;
}

async function deleteAlert(id) {
  const alerts = await readAlertsFromFile();
  const index = alerts.findIndex((a) => a.id === id);

  if (index === -1) {
    const error = new Error('Alert not found');
    error.status = 404;
    throw error;
  }

  const [removed] = alerts.splice(index, 1);
  await writeAlertsToFile(alerts);
  return removed;
}

module.exports = {
  getAllAlerts,
  createAlert,
  updateAlert,
  deleteAlert
};

