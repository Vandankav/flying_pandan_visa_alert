const alertService = require('../services/alertService');

async function getAlerts(req, res, next) {
  try {
    const { country, status } = req.query;
    const alerts = await alertService.getAllAlerts({ country, status });
    res.json(alerts);
  } catch (err) {
    next(err);
  }
}

async function createAlert(req, res, next) {
  try {
    const alert = await alertService.createAlert(req.body);
    res.status(201).json(alert);
  } catch (err) {
    next(err);
  }
}

async function updateAlert(req, res, next) {
  try {
    const { id } = req.params;
    const updated = await alertService.updateAlert(id, req.body);
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteAlert(req, res, next) {
  try {
    const { id } = req.params;
    const removed = await alertService.deleteAlert(id);
    res.json({ message: 'Alert deleted', alert: removed });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAlerts,
  createAlert,
  updateAlert,
  deleteAlert
};

