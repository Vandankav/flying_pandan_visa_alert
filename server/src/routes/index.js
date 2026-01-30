const express = require('express');
const alertRoutes = require('./alertRoutes');

const router = express.Router();

router.use('/alerts', alertRoutes);

module.exports = router;

