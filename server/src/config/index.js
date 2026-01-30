const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const ROOT_DIR = path.resolve(__dirname, '..', '..');

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  alertsFilePath: path.resolve(ROOT_DIR, process.env.ALERTS_FILE_PATH || './alerts.json')
};

