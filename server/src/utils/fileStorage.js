const fs = require('fs').promises;
const { alertsFilePath } = require('../config');

async function ensureFileExists() {
  try {
    await fs.access(alertsFilePath);
  } catch {
    await fs.writeFile(alertsFilePath, '[]', 'utf-8');
  }
}

async function readAlertsFromFile() {
  await ensureFileExists();
  const data = await fs.readFile(alertsFilePath, 'utf-8');
  try {
    return JSON.parse(data || '[]');
  } catch {
    return [];
  }
}

async function writeAlertsToFile(alerts) {
  await fs.writeFile(alertsFilePath, JSON.stringify(alerts, null, 2), 'utf-8');
}

module.exports = {
  readAlertsFromFile,
  writeAlertsToFile
};

