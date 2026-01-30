const app = require('./app');
const { port } = require('./config');

app.listen(port, () => {
  console.log(`Visa Alert Tracker server running on http://localhost:${port}`);
});

