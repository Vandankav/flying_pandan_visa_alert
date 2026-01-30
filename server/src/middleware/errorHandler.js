const { env } = require('../config');

function errorHandler(err, req, res, next) {
  console.error('Error handler:', err);

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  const response = {
    message
  };

  if (env === 'development' && err.stack) {
    response.stack = err.stack;
  }

  res.status(status).json(response);
}

module.exports = errorHandler;

